# ai-vibe-todo-tracker

Todo tracker per sesi untuk DeepSeek Harness dengan panel kanan real-time dan tool agent `vibe_todo`.

## Fitur Utama

- **Panel kanan real-time** — daftar tugas dengan prioritas (High/Medium/Low), status pending/inProgress/done, dan progress bar persentase; tersinkron tanpa refresh.
- **Tool agent `vibe_todo`** — aksi `add`, `update`, `toggle`, `check`, `delete`, `list`, `clear_completed`.
- **Penyimpanan per sesi** — JSON atomik di `$DSH_HOME/vibe-todo/<session>.json`, aman dari tabrakan tulis.
- **HTTP lokal** — `GET/POST /vibe-todo?session=<id>` dan `POST /vibe-todo/write?session=<id>` untuk panel.
- **Render output ringkas** — checklist `[ ]`, `[~]`, `[x]` dengan total dan persentase selesai.

## Cara Instalasi

1. Letakkan folder ini di workspace, misalnya `~/Dokumen/deepseek-harness/default-workspace/ai-vibe-todo-tracker`.
2. Di profil DSH aktif (`~/.dsh/profiles/<profil>/package.json`), tambahkan:
   ```json
   "@local/ai-vibe-todo-tracker": "link:/path/ke/ai-vibe-todo-tracker"
   ```
3. Tambahkan `"@local/ai-vibe-todo-tracker"` ke `dsh.profile.bundles`.
4. Restart DSH dan refresh Web GUI.

## Contoh Penggunaan

Agent memanggil tool `vibe_todo`:

```json
{ "action": "add", "title": "Tulis README", "priority": "High" }
{ "action": "check", "id": "<id>" }
{ "action": "list" }
```

Output:

```text
AI Vibe Todo — 1/1 done (100%)
[x] Tulis README (High) id=<id>
```

Panel kanan menampilkan daftar yang sama untuk sesi aktif dan diperbarui segera setiap tool dipanggil.

## Struktur File

- `index.js` — host plugin: store per sesi, route HTTP, dan tool `vibe_todo`
- `client.js` — panel kanan (drag, tambah, toggle, hapus)
- `cordis.patch.yml` — penyisipan bundle
- `package.json` — manifest bundle/client DSH
