window.__ModuleLoader__.load({
  id: '@local/ai-vibe-todo-tracker',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const OPEN_KEY = 'vibe-todo:open';
    const PRIORITIES = ['High', 'Medium', 'Low'];

    const css = `
.vtd-ctl{display:inline-flex;align-items:center;gap:6px;padding:3px 8px;border-radius:9px;cursor:pointer;
 font:500 12px/1.2 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--dsw-alias-label-secondary,#a0a0a8);
 background:transparent;border:1px solid transparent;transition:all .16s ease}
.vtd-ctl:hover{color:var(--dsw-alias-label-primary,#e8e8ea);border-color:var(--dsw-alias-border-l1,rgba(255,255,255,.16));
 background:var(--dsw-alias-bg-layer-2,#2a2a30)}
.vtd-ctl .n{font-variant-numeric:tabular-nums;opacity:.85}

.vtd-panel{position:fixed;right:16px;top:96px;bottom:96px;width:326px;z-index:2147483000;display:flex;flex-direction:column;
 font:400 13px/1.45 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--dsw-alias-label-primary,#e8e8ea);
 background:color-mix(in srgb, var(--dsw-alias-bg-layer-1,#1f1f23) 88%, transparent);
 -webkit-backdrop-filter:blur(18px) saturate(140%);backdrop-filter:blur(18px) saturate(140%);
 border:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.14));border-radius:16px;overflow:hidden;
 box-shadow:0 1px 1px rgba(0,0,0,.10), 0 12px 28px rgba(0,0,0,.26), inset 0 1px 0 rgba(255,255,255,.05);
 animation:vtdIn .18s cubic-bezier(.22,.8,.3,1)}
@keyframes vtdIn{from{opacity:0;transform:translateY(8px) scale(.985)}to{opacity:1;transform:none}}

.vtd-head{padding:13px 14px 11px;border-bottom:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.09));
 cursor:grab;user-select:none;background:linear-gradient(180deg,rgba(255,255,255,.045),transparent)}
.vtd-head:active{cursor:grabbing}
.vtd-head-top{display:flex;align-items:center;gap:8px;margin-bottom:9px}
.vtd-dots{display:grid;grid-template-columns:repeat(2,3px);gap:2px;opacity:.45;flex:none}
.vtd-dots i{width:3px;height:3px;border-radius:50%;background:currentColor;display:block}
.vtd-name{font-weight:650;font-size:13px;letter-spacing:.01em;flex:1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vtd-pct{font-variant-numeric:tabular-nums;font-weight:650;font-size:12.5px;color:var(--dsw-alias-brand-primary,#4d8dff)}
.vtd-count{font-size:11px;color:var(--dsw-alias-label-secondary,#a0a0a8);font-variant-numeric:tabular-nums;flex:none}
.vtd-bar{height:7px;border-radius:999px;background:var(--dsw-alias-bg-layer-2,#2a2a30);overflow:hidden;
 box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}
.vtd-fill{height:100%;border-radius:999px;transition:width .32s cubic-bezier(.22,.8,.3,1);
 background:linear-gradient(90deg,var(--dsw-alias-brand-primary,#4d8dff),color-mix(in srgb, var(--dsw-alias-state-success-primary,#2ea043) 70%, var(--dsw-alias-brand-primary,#4d8dff)));
 box-shadow:0 0 10px color-mix(in srgb, var(--dsw-alias-brand-primary,#4d8dff) 45%, transparent)}

.vtd-body{flex:1;overflow:auto;padding:10px 12px 6px;scrollbar-width:thin;
 scrollbar-color:var(--dsw-alias-border-l2,rgba(255,255,255,.2)) transparent}
.vtd-body::-webkit-scrollbar{width:8px}
.vtd-body::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l2,rgba(255,255,255,.18));border-radius:99px;border:2px solid transparent;background-clip:content-box}
.vtd-group{margin-bottom:12px}
.vtd-gtitle{display:flex;align-items:center;gap:7px;margin:2px 2px 6px;font-size:10.5px;font-weight:650;
 letter-spacing:.07em;text-transform:uppercase;color:var(--dsw-alias-label-secondary,#a0a0a8)}
.vtd-gdot{width:6px;height:6px;border-radius:50%;flex:none}
.vtd-gdot.inProgress{background:var(--dsw-alias-state-warn-primary,#d29922);box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-state-warn-primary,#d29922) 60%,transparent)}
.vtd-gdot.pending{background:var(--dsw-alias-state-idle-primary,#8b8b94)}
.vtd-gdot.done{background:var(--dsw-alias-state-success-primary,#2ea043);box-shadow:0 0 6px color-mix(in srgb,var(--dsw-alias-state-success-primary,#2ea043) 60%,transparent)}
.vtd-gcount{margin-left:auto;font-size:10.5px;font-weight:600;padding:0 6px;border-radius:999px;line-height:16px;
 background:var(--dsw-alias-bg-layer-2,#2a2a30);color:var(--dsw-alias-label-secondary,#a0a0a8);font-variant-numeric:tabular-nums}
.vtd-empty{font-size:11.5px;color:var(--dsw-alias-label-secondary,#a0a0a8);opacity:.65;padding:4px 6px 6px 8px}

.vtd-row{display:flex;align-items:center;gap:9px;padding:6px 7px;border-radius:10px;transition:background .14s ease}
.vtd-row:hover{background:var(--dsw-alias-bg-layer-2,#2a2a30)}
.vtd-box{width:17px;height:17px;flex:none;display:grid;place-items:center;cursor:pointer;padding:0;
 border-radius:6px;border:1.5px solid var(--dsw-alias-border-l2,rgba(255,255,255,.28));
 background:transparent;color:transparent;transition:all .16s ease}
.vtd-box:hover{border-color:var(--dsw-alias-brand-primary,#4d8dff);transform:scale(1.06)}
.vtd-box.on{background:var(--dsw-alias-brand-primary,#4d8dff);border-color:transparent;color:#fff;
 box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#4d8dff) 22%,transparent)}
.vtd-box.half{border-color:var(--dsw-alias-state-warn-primary,#d29922);color:var(--dsw-alias-state-warn-primary,#d29922)}
.vtd-box svg{width:11px;height:11px;display:block}
.vtd-text{flex:1;min-width:0;overflow-wrap:anywhere;cursor:pointer;font-size:12.5px}
.vtd-text.done{text-decoration:line-through;text-decoration-thickness:1.5px;color:var(--dsw-alias-label-secondary,#a0a0a8);opacity:.75}
.vtd-prio{display:inline-flex;align-items:center;gap:4px;font-size:10px;font-weight:600;padding:2px 7px 2px 6px;border-radius:999px;flex:none;
 background:color-mix(in srgb,currentColor 13%,transparent);border:1px solid color-mix(in srgb,currentColor 32%,transparent)}
.vtd-prio i{width:5px;height:5px;border-radius:50%;background:currentColor;display:block}
.vtd-prio.High{color:var(--dsw-alias-state-error-primary,#e5534b)}
.vtd-prio.Medium{color:var(--dsw-alias-state-warn-primary,#d29922)}
.vtd-prio.Low{color:var(--dsw-alias-state-success-primary,#2ea043)}
.vtd-del{width:22px;height:22px;display:grid;place-items:center;flex:none;border:none;border-radius:7px;cursor:pointer;
 background:transparent;color:var(--dsw-alias-label-secondary,#a0a0a8);opacity:0;transition:all .14s ease;font-size:14px;line-height:1;padding:0}
.vtd-row:hover .vtd-del,.vtd-del:focus-visible{opacity:.85}
.vtd-del:hover{background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#e5534b) 16%,transparent);
 color:var(--dsw-alias-state-error-primary,#e5534b);opacity:1}

.vtd-foot{padding:10px 12px 12px;border-top:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.09));
 background:linear-gradient(0deg,rgba(255,255,255,.035),transparent);display:flex;flex-direction:column;gap:8px}
.vtd-clear{align-self:flex-start;font-size:11px;font-weight:600;padding:2px 0;border:none;background:none;cursor:pointer;
 color:var(--dsw-alias-label-secondary,#a0a0a8);border-bottom:1px dashed transparent;transition:all .15s ease}
.vtd-clear:hover{color:var(--dsw-alias-state-error-primary,#e5534b);border-bottom-color:currentColor}
.vtd-add{display:flex;align-items:center;gap:6px}
.vtd-input{flex:1;min-width:0;padding:7px 10px;font-size:12.5px;border-radius:10px;
 background:var(--dsw-alias-bg-base,rgba(0,0,0,.2));color:var(--dsw-alias-label-primary,#e8e8ea);
 border:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.14));outline:none;transition:all .16s ease}
.vtd-input::placeholder{color:var(--dsw-alias-label-secondary,#a0a0a8);opacity:.8}
.vtd-input:focus{border-color:var(--dsw-alias-brand-primary,#4d8dff);
 box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary,#4d8dff) 16%,transparent)}
.vtd-select{flex:none;padding:7px 6px;font-size:11px;font-weight:600;border-radius:10px;
 background:var(--dsw-alias-bg-layer-2,#2a2a30);color:var(--dsw-alias-label-primary,#e8e8ea);
 border:1px solid var(--dsw-alias-border-l1,rgba(255,255,255,.14));cursor:pointer;outline:none}
.vtd-addbtn{flex:none;width:32px;height:32px;display:grid;place-items:center;border-radius:10px;cursor:pointer;
 border:none;color:#fff;background:linear-gradient(180deg,color-mix(in srgb,var(--dsw-alias-brand-primary,#4d8dff) 92%,#fff),
 var(--dsw-alias-brand-primary,#4d8dff));box-shadow:0 1px 2px rgba(0,0,0,.28),0 4px 10px color-mix(in srgb,var(--dsw-alias-brand-primary,#4d8dff) 30%,transparent);
 transition:all .15s ease}
.vtd-addbtn:hover{transform:translateY(-1px);filter:brightness(1.06)}
.vtd-addbtn:active{transform:translateY(0)}
.vtd-err{font-size:11px;color:var(--dsw-alias-state-error-primary,#e5534b)}
`;

    function ChecklistIcon() {
      return h('svg', { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none',
        stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M9 6h11M9 12h11M9 18h11' }),
        h('path', { d: 'M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2' }));
    }

    function CheckMark() {
      return h('svg', { viewBox: '0 0 16 16', 'aria-hidden': true },
        h('path', { d: 'M3 8.5l3 3 7-7', fill: 'none', stroke: 'currentColor', strokeWidth: 2.2,
          strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function nextStatus(status) {
      return status === 'pending' ? 'inProgress' : status === 'inProgress' ? 'done' : 'pending';
    }

    function Tracker(props) {
      const sessionId = props.sessionId;
      const [items, setItems] = React.useState([]);
      const [open, setOpen] = React.useState(() => {
        try { return window.localStorage.getItem(OPEN_KEY) === '1'; } catch (e) { return false; }
      });
      const [draft, setDraft] = React.useState('');
      const [prio, setPrio] = React.useState('Medium');
      const [error, setError] = React.useState('');
      const [pos, setPos] = React.useState(null);

      const query = '?session=' + encodeURIComponent(String(sessionId));
      const readEndpoint = '/vibe-todo' + query;
      const writeEndpoint = '/vibe-todo/write' + query;

      const refresh = React.useCallback(() => {
        fetch(readEndpoint, { headers: { accept: 'application/json' } })
          .then((res) => res.json())
          .then((data) => { if (Array.isArray(data.items)) setItems(data.items); })
          .catch(() => {});
      }, [readEndpoint]);

      React.useEffect(() => { refresh(); }, [refresh]);
      React.useEffect(() => {
        if (!open) return undefined;
        const timer = setInterval(refresh, 2000);
        return () => clearInterval(timer);
      }, [open, refresh]);

      const send = React.useCallback((op) => {
        setError('');
        fetch(writeEndpoint, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(op),
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.error) setError(data.error);
            if (Array.isArray(data.items)) setItems(data.items);
          })
          .catch((err) => setError(String(err && err.message ? err.message : err)));
      }, [writeEndpoint]);

      const toggleOpen = () => {
        setOpen((prev) => {
          const next = !prev;
          try { window.localStorage.setItem(OPEN_KEY, next ? '1' : '0'); } catch (e) {}
          return next;
        });
      };

      const done = items.filter((item) => item.status === 'done').length;
      const percent = items.length ? Math.round((done / items.length) * 100) : 0;
      const groups = [['inProgress', 'In Progress'], ['pending', 'Pending'], ['done', 'Done']];
      const Portal = typeof props.useDocumentPortal === 'function' ? props.useDocumentPortal() : null;

      const onDragStart = (event) => {
        if (event.button !== 0) return;
        const el = event.currentTarget.closest('.vtd-panel');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const dx = event.clientX - rect.left;
        const dy = event.clientY - rect.top;
        setPos({ left: rect.left, top: rect.top });
        const move = (e) => setPos({
          left: Math.max(8, Math.min(e.clientX - dx, window.innerWidth - 90)),
          top: Math.max(8, Math.min(e.clientY - dy, window.innerHeight - 60)),
        });
        const up = () => {
          window.removeEventListener('pointermove', move);
          window.removeEventListener('pointerup', up);
        };
        window.addEventListener('pointermove', move);
        window.addEventListener('pointerup', up);
      };

      // Double-click the header: forget the dragged position, snap back to the default dock.
      const resetPos = () => setPos(null);

      const add = () => {
        const title = draft.trim();
        if (!title) return;
        send({ action: 'add', title, priority: prio });
        setDraft('');
      };

      const panel = open
        ? h('div', {
            className: 'vtd-panel', role: 'region', 'aria-label': 'AI Vibe Todo Tracker',
            style: pos ? { left: pos.left + 'px', top: pos.top + 'px', right: 'auto', bottom: 'auto' } : undefined,
          },
            h('div', {
              className: 'vtd-head', onPointerDown: onDragStart, onDoubleClick: resetPos,
              title: 'Drag to move · double-click to reset position',
            },
              h('div', { className: 'vtd-head-top' },
                h('span', { className: 'vtd-dots', 'aria-hidden': true },
                  h('i'), h('i'), h('i'), h('i'), h('i'), h('i')),
                h('span', { className: 'vtd-name' }, 'AI Vibe Todo'),
                h('span', { className: 'vtd-count' }, done + '/' + items.length),
                h('span', { className: 'vtd-pct' }, percent + '%')),
              h('div', { className: 'vtd-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': percent },
                h('div', { className: 'vtd-fill', style: { width: percent + '%' } }))),
            h('div', { className: 'vtd-body' },
              groups.map(([status, label]) => {
                const group = items.filter((item) => item.status === status);
                return h('div', { className: 'vtd-group', key: status },
                  h('div', { className: 'vtd-gtitle' },
                    h('span', { className: 'vtd-gdot ' + status }),
                    h('span', null, label),
                    h('span', { className: 'vtd-gcount' }, String(group.length))),
                  group.length === 0
                    ? h('div', { className: 'vtd-empty' }, 'No tasks')
                    : group.map((item) => {
                        const checked = item.status === 'done';
                        const half = item.status === 'inProgress';
                        return h('div', { className: 'vtd-row', key: item.id },
                          h('button', {
                            type: 'button',
                            className: 'vtd-box' + (checked ? ' on' : half ? ' half' : ''),
                            'aria-label': 'Toggle ' + item.title,
                            'aria-pressed': checked,
                            title: 'Pending → In Progress → Done',
                            onClick: () => send({ action: 'update', id: item.id, status: nextStatus(item.status) }),
                          }, checked ? h(CheckMark) : null),
                          h('span', {
                            className: 'vtd-text' + (checked ? ' done' : ''),
                            title: 'Click to cycle status',
                            onClick: () => send({ action: 'update', id: item.id, status: nextStatus(item.status) }),
                          }, item.title),
                          h('span', { className: 'vtd-prio ' + item.priority }, h('i'), item.priority),
                          h('button', {
                            type: 'button', className: 'vtd-del', title: 'Delete task', 'aria-label': 'Delete ' + item.title,
                            onClick: () => send({ action: 'delete', id: item.id }),
                          }, '×'));
                      }));
              })),
            h('div', { className: 'vtd-foot' },
              error ? h('div', { className: 'vtd-err' }, error) : null,
              h('button', { type: 'button', className: 'vtd-clear', onClick: () => send({ action: 'clear_completed' }) }, 'Clear completed'),
              h('div', { className: 'vtd-add' },
                h('input', {
                  className: 'vtd-input', placeholder: 'Add a task…', value: draft,
                  onChange: (event) => setDraft(event.target.value),
                  onKeyDown: (event) => { if (event.key === 'Enter') add(); },
                }),
                h('select', {
                  className: 'vtd-select', value: prio, 'aria-label': 'Priority',
                  onChange: (event) => setPrio(event.target.value),
                }, PRIORITIES.map((option) => h('option', { key: option, value: option }, option))),
                h('button', { type: 'button', className: 'vtd-addbtn', onClick: add, title: 'Add task', 'aria-label': 'Add task' },
                  h('svg', { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor',
                    strokeWidth: 2.4, strokeLinecap: 'round', 'aria-hidden': true },
                    h('path', { d: 'M12 5v14M5 12h14' }))))))
        : null;

      return h(React.Fragment, null,
        h('style', null, css),
        h('button', {
          type: 'button', className: 'vtd-ctl', title: 'AI Vibe Todo Tracker', 'aria-label': 'Toggle AI Vibe Todo Tracker',
          'aria-expanded': open, onClick: toggleOpen,
        }, h(ChecklistIcon), h('span', { className: 'n' }, done + '/' + items.length)),
        panel && Portal ? h(Portal, null, panel) : panel);
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock', id: 'ai-vibe-todo-tracker', order: 12, label: 'AI Vibe Todo Tracker',
        }, Tracker));
      },
    };
  },
});
