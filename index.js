/**
 * AI Vibe Todo Tracker — Host half.
 *
 * Per-Session todo store (JSON file per session id) shared by two callers:
 *  - the agent tool `vibe_todo` (add / update / toggle / delete / list / clear_completed)
 *  - the right-side panel, over one local HTTP route `/vibe-todo`
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const SESSION_ID = /^[A-Za-z0-9_.:@-]{1,200}$/;
const PRIORITIES = ['High', 'Medium', 'Low'];
const STATUSES = ['pending', 'inProgress', 'done'];

function storeDir() {
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
  return path.join(home, 'vibe-todo');
}

function fileFor(sessionId) {
  if (typeof sessionId !== 'string' || !SESSION_ID.test(sessionId)) {
    throw new Error('invalid session id');
  }
  return path.join(storeDir(), sessionId.replace(/[:]/g, '_') + '.json');
}

function readStore(sessionId) {
  const file = fileFor(sessionId);
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (Array.isArray(parsed.items)) return { items: parsed.items };
  } catch (error) {
    if (error && error.code !== 'ENOENT') console.warn('[vibe-todo] read failed', error.message);
  }
  return { items: [] };
}

function writeStore(sessionId, store) {
  const file = fileFor(sessionId);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify({ version: 1, items: store.items }, null, 2));
  fs.renameSync(tmp, file);
}

function summary(items) {
  const done = items.filter((item) => item.status === 'done').length;
  return { total: items.length, done, percent: items.length ? Math.round((done / items.length) * 100) : 0 };
}

function newId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

/** Apply one operation to a store; returns the resulting store all callers share. */
function applyOp(sessionId, op) {
  const store = readStore(sessionId);
  const items = store.items;
  const find = (id) => items.find((item) => item.id === id);

  switch (op.action) {
    case 'add': {
      const title = typeof op.title === 'string' ? op.title.trim() : '';
      if (!title) throw new Error('add requires title');
      items.push({
        id: newId(),
        title,
        status: STATUSES.includes(op.status) ? op.status : 'pending',
        priority: PRIORITIES.includes(op.priority) ? op.priority : 'Medium',
      });
      break;
    }
    case 'update': {
      const item = find(op.id);
      if (!item) throw new Error('no todo with id ' + String(op.id));
      if (typeof op.title === 'string' && op.title.trim()) item.title = op.title.trim();
      if (PRIORITIES.includes(op.priority)) item.priority = op.priority;
      if (STATUSES.includes(op.status)) item.status = op.status;
      break;
    }
    case 'toggle':
    case 'check': {
      const item = find(op.id);
      if (!item) throw new Error('no todo with id ' + String(op.id));
      if (op.action === 'check') {
        item.status = op.status === 'pending' || op.status === 'inProgress' ? op.status : 'done';
      } else {
        item.status = item.status === 'done' ? 'pending' : 'done';
      }
      break;
    }
    case 'delete': {
      const index = items.findIndex((item) => item.id === op.id);
      if (index < 0) throw new Error('no todo with id ' + String(op.id));
      items.splice(index, 1);
      break;
    }
    case 'clear_completed': {
      store.items = items.filter((item) => item.status !== 'done');
      break;
    }
    case 'list': {
      break;
    }
    default:
      throw new Error('unknown action ' + String(op.action));
  }

  if (op.action !== 'list') writeStore(sessionId, store);
  const current = readStore(sessionId);
  return { items: current.items, progress: summary(current.items) };
}

function json(res, status, body) {
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

/** Host plugin entry. */
export const inject = ['webServer', 'tools'];

export function apply(ctx) {
  const routePath = '/vibe-todo';
  const resource = async (request) => {
    const url = new URL(request.url);
    const sessionId = url.searchParams.get('session') || '';
    if (!SESSION_ID.test(sessionId)) {
      return new Response(JSON.stringify({ error: 'invalid session' }), {
        status: 400, headers: { 'content-type': 'application/json' },
      });
    }
    if (request.method === 'GET') {
      const store = readStore(sessionId);
      return new Response(JSON.stringify({ items: store.items, progress: summary(store.items) }), {
        headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'method not allowed' }), {
        status: 405, headers: { 'content-type': 'application/json' },
      });
    }
    try {
      const op = await request.json();
      const result = applyOp(sessionId, op && typeof op === 'object' ? op : {});
      return new Response(JSON.stringify(result), {
        headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
      });
    } catch (error) {
      return new Response(JSON.stringify({ error: String((error && error.message) || error) }), {
        status: 400, headers: { 'content-type': 'application/json' },
      });
    }
  };

  if (ctx.webServer) {
    ctx.effect(() => ctx.webServer.register({ kind: 'exact', path: routePath, resource, auth: 'anonymous' }));
    ctx.effect(() => ctx.webServer.register({
      kind: 'exact',
      path: routePath + '/write',
      auth: 'anonymous',
      async handler(req, res) {
        if (req.method !== 'POST') return json(res, 405, { error: 'method not allowed' });
        const url = new URL(req.url, 'http://localhost');
        const sessionId = url.searchParams.get('session') || '';
        if (!SESSION_ID.test(sessionId)) return json(res, 400, { error: 'invalid session' });
        const chunks = [];
        for await (const chunk of req) chunks.push(chunk);
        try {
          const op = JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
          return json(res, 200, applyOp(sessionId, op && typeof op === 'object' ? op : {}));
        } catch (error) {
          return json(res, 400, { error: String((error && error.message) || error) });
        }
      },
    }));
  }
  ctx.effect(() => ctx.tools.register({
    name: 'vibe_todo',
    description:
      'Maintain the AI Vibe Todo Tracker panel (right side of the DSH UI) for this session. ' +
      'Whenever you break a feature plan into steps, immediately call this tool with action "add" for every step, ' +
      'then call action "check" (or "toggle") the moment each step is actually finished so the panel updates in real time. ' +
      'Use action "list" to see current ids, "update" to change title/priority/status, "delete" to remove one, ' +
      '"clear_completed" to drop every done item. Actions: add, update, toggle, check, delete, list, clear_completed.',
    parameters: {
      type: 'object',
      properties: {
        action: {
          type: 'string',
          enum: ['add', 'update', 'toggle', 'check', 'delete', 'list', 'clear_completed'],
          description: 'Operation to perform.',
        },
        id: { type: 'string', description: 'Target todo id (update, toggle, check, delete).' },
        title: { type: 'string', description: 'Todo text (add, update).' },
        status: {
          type: 'string',
          enum: STATUSES,
          description: 'Target status for update/check; "done" checks an item off.',
        },
        priority: { type: 'string', enum: PRIORITIES, description: 'Priority label (add, update).' },
      },
      required: ['action'],
      additionalProperties: false,
    },
    output: {
      schema: {
        type: 'object',
        properties: {
          items: { type: 'array', items: { type: 'object' } },
          progress: {
            type: 'object',
            properties: { total: { type: 'number' }, done: { type: 'number' }, percent: { type: 'number' } },
          },
        },
      },
      render(args, value) {
        const items = Array.isArray(value.items) ? value.items : [];
        const lines = items.length
          ? items.map((item) => {
              const mark = item.status === 'done' ? '[x]' : item.status === 'inProgress' ? '[~]' : '[ ]';
              return `${mark} ${item.title} (${item.priority}) id=${item.id}`;
            })
          : ['(no tasks)'];
        const p = value.progress || { total: 0, done: 0, percent: 0 };
        return [{
          type: 'text',
          text: `AI Vibe Todo — ${p.done}/${p.total} done (${p.percent}%)\n` + lines.join('\n'),
        }];
      },
    },
    host: 'independent',
    async execute(args, exec) {
      const agent = (exec && exec.agent) || ctx.agents?.currentInitiator?.();
      const sessionId = agent && agent.session ? agent.session.id : undefined;
      if (!sessionId) throw new Error('vibe_todo requires a calling session');
      return applyOp(sessionId, args && typeof args === 'object' ? args : {});
    },
  }));
}
