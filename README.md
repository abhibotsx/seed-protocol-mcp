<p align="center">
  <h1 align="center">🧬 SEED</h1>
  <p align="center"><strong>Your AI forgets you after every chat. SEED makes it remember.</strong></p>
  <p align="center">One memory for Claude, Cursor, Windsurf and VS Code. Set up in one command.</p>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/seed-protocol-mcp"><img src="https://img.shields.io/npm/v/seed-protocol-mcp?style=flat-square&color=7c3aed" alt="npm"></a>
  <a href="https://www.npmjs.com/package/seed-protocol-mcp"><img src="https://img.shields.io/npm/dm/seed-protocol-mcp?style=flat-square&color=7c3aed" alt="downloads"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-7c3aed?style=flat-square" alt="MIT"></a>
</p>

---

## What it does

**Without SEED**, every new chat starts from zero:

> You: use pnpm, not npm
> *(next day, new chat)*
> AI: run `npm install`…

**With SEED**, the AI loads what it knows about you before it answers:

> AI: running `pnpm install` (you told me before: pnpm, never npm)

It saves four things and brings them back in every chat and every app you connect:

| | What | Example |
|---|---|---|
| 🧠 | **Memories** | "Works in Python and FastAPI", "Deploys with Docker" |
| 🚫 | **Corrections** | "Never use npm here" — loaded first, every time |
| 📓 | **Daily log** | What you did today and what's next |
| 📚 | **Notes** | How-tos the AI wrote down so it doesn't re-learn them |

## Start in 1 minute

1. Get a free API key at **[seed.abhibots.com/login](https://seed.abhibots.com/login)**
2. Run:
   ```bash
   npx seed-protocol-mcp setup YOUR_API_KEY
   ```
   It finds Claude Desktop, Claude Code, Cursor, Windsurf and VS Code (Cline) on your machine and adds SEED to each.
3. Restart your editor and open a chat. That's it.

On the first chat the AI offers to learn from your past Claude Code / Cursor chats. It shows you a preview first and **only uploads if you say yes**.

### Pick a mode

| Mode | Command | Where your memory lives |
|---|---|---|
| **Online** (default) | `npx seed-protocol-mcp setup KEY` | Your SEED account, encrypted. Same memory on every device |
| **Local only** | `npx seed-protocol-mcp setup --local` | Only on this computer (`~/.seed`). No account, nothing sent |
| **Hybrid** | `npx seed-protocol-mcp setup --hybrid KEY` | On this computer, plus only the parts you choose to sync |

> **Using Claude Code or Gemini CLI?** There's an even simpler install with browser login and no API key: **[seed-plugin](https://github.com/abhibotsx/seed-plugin)**. Both use the same memory.

## Privacy, in short

- Your full chat history **stays on your computer**. Only a short daily summary and preferences you wrote yourself are uploaded, and only after you say yes.
- Passwords, API keys and tokens are **removed automatically** before anything is saved.
- What's stored on the server is **encrypted** with a key derived from your API key.
- Full policy: [seed.abhibots.com/privacy](https://seed.abhibots.com/privacy)

<details>
<summary><strong>What exactly gets uploaded?</strong></summary>

After an import you see: `Upload N daily logs and M preference memories to your SEED dashboard? (y/N)`. Only `y` (or `--yes`) uploads; `--local-only` never does.

- One digest per day: date, session and message counts, project folder names, and the first line of each of your prompts (shortened)
- Up to 50 preference sentences you wrote yourself (lines with *always / never / don't / prefer / instead …*)
- One import record with counts only

AI replies, tool output, code and full conversations are **never** uploaded.

OpenClaw is the exception, on purpose: an OpenClaw agent's notes (`memory/*.md`, `MEMORY.md`, committed skills) go as written, with secrets scrubbed. `SOUL.md`, `USER.md`, installed skill packs and session transcripts are not read.

Scrubbed secrets: OpenAI/Anthropic/SEED keys, AWS keys, GitHub/Slack/Google/Stripe/Telegram tokens, JWTs, bearer tokens, PEM private keys, `user:pass@` URLs and `api_key=… / password: …` lines become `[REDACTED:<type>]`. The server scrubs again on write.
</details>

<details>
<summary><strong>All tools the AI gets</strong></summary>

| Tool | What it does |
|------|--------------|
| `load_soul` | Start of every chat: who you are, your corrections, top memories, last log |
| `build_soul` | First chat: learn from your past chats (preview first, upload only with your OK) |
| `remember` / `recall` | Save / search memories (keyword + meaning search) |
| `correct` | Save a correction forever; repeats get stricter |
| `daily_log` | End of a session: what was done and what's next |
| `kb_write` / `kb_search` | Save / read how-to notes |
| `history_search` | Search your past AI chats on this computer (no network) |
| `search` | One search over everything |
| `get_soul_state` / `evolve_soul` / `get_skills` | Learned habits and skills |
| `ws_tree` `ws_read` `ws_write` `ws_mkdir` `ws_move` `ws_archive` | Shared Markdown workspace. The AI never deletes, it archives |
| `projects` / `project_update` | Project cards (status, repo, live URL) kept current by the AI |
| `send_report` / `my_reports` | With your OK, report a bug or idea to the SEED team |

Workspace, cloud `search` and reports need online or hybrid mode.
</details>

<details>
<summary><strong>CLI commands</strong></summary>

```bash
npx seed-protocol-mcp setup <KEY>          # add SEED to your editors
npx seed-protocol-mcp import claude-code   # learn from Claude Code history
npx seed-protocol-mcp import cursor        # learn from Cursor history (best effort)
npx seed-protocol-mcp import openclaw      # import an OpenClaw agent's notes
npx seed-protocol-mcp sync                 # hybrid: push waiting changes now
npx seed-protocol-mcp status               # check key, server and local counts
```

Import options: `--yes` (upload without asking) · `--local-only` (never upload) · `--days N` (default 30, `0` = all) · `--path P` (custom history location) · `--full` (re-read everything) · `--key K`.

Re-running an import is safe: only new or changed items are sent. So this works on a cron:

```bash
*/15 * * * * npx -y seed-protocol-mcp import openclaw --yes >> ~/.seed/openclaw-sync.log 2>&1
```
</details>

<details>
<summary><strong>Manual setup and settings</strong></summary>

```json
{
  "mcpServers": {
    "seed-protocol": {
      "command": "npx",
      "args": ["-y", "seed-protocol-mcp@latest"],
      "env": {
        "SEED_API_KEY": "YOUR_API_KEY",
        "SEED_API_URL": "https://seed.abhibots.com"
      }
    }
  }
}
```

| Env var | Default | Purpose |
|---------|---------|---------|
| `SEED_API_KEY` | — | Your key from the dashboard |
| `SEED_API_URL` | `https://seed.abhibots.com` | Server URL |
| `SEED_HOME` | `~/.seed` | Local files |
| `SEED_MODE` | — | `local`, `hybrid` or `online` |
| `CLAUDE_CONFIG_DIR` | `~/.claude` | Where Claude Code history is |
| `OPENCLAW_PROFILE` | — | Read `~/.openclaw-<profile>/workspace` |

Needs Node.js 18+. No native build (uses [sql.js](https://github.com/sql-js/sql.js)).
</details>

## Links

🌐 [seed.abhibots.com](https://seed.abhibots.com) · 📚 [Docs](https://seed.abhibots.com/docs) · 📦 [npm](https://www.npmjs.com/package/seed-protocol-mcp) · 🔌 [seed-plugin](https://github.com/abhibotsx/seed-plugin)

## License

[MIT](LICENSE). SEED Protocol™ and the SEED name and logo are trademarks of Abhiraj Singh; the license does not grant rights to use them.
