<p align="center">
  <h1 align="center">🧬 SEED</h1>
  <p align="center"><strong>Open source memory for your AI. Tell it once, every AI remembers.</strong></p>
  <p align="center">One memory for Claude, ChatGPT, Cursor, Windsurf and VS Code. An alternative to Mem0 and Zep.<br/>Runs 100% on your computer, or synced across devices. Set up in one command.</p>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/seed-protocol-mcp"><img src="https://img.shields.io/npm/v/seed-protocol-mcp?style=flat-square&color=7c3aed" alt="npm"></a>
  <a href="https://www.npmjs.com/package/seed-protocol-mcp"><img src="https://img.shields.io/npm/dm/seed-protocol-mcp?style=flat-square&color=7c3aed" alt="downloads"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-7c3aed?style=flat-square" alt="MIT"></a>
  <a href="https://github.com/abhibotsx/seed-protocol-mcp/actions/workflows/ci.yml"><img src="https://github.com/abhibotsx/seed-protocol-mcp/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
</p>

<p align="center">
  <a href="https://seed.abhibots.com/?utm_source=github&utm_medium=readme&utm_campaign=seed-mcp">Website</a> ·
  <a href="https://seed.abhibots.com/docs">Docs</a> ·
  <a href="#benchmark">Benchmark</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="CHANGELOG.md">Changelog</a>
</p>

---

## The problem

Every AI forgets you when the chat ends. Switch from Claude to Cursor, or open a new chat, and you explain your project, your stack and your rules all over again.

**Without SEED:**

> You: use pnpm, not npm
> *(next day, new chat)*
> AI: run `npm install`…

**With SEED**, the AI loads what it knows about you before it answers:

> AI: running `pnpm install` (you told me before: pnpm, never npm)

## Install

```bash
npx seed-protocol-mcp setup --local
```

That's it. No account, no API key. It finds Claude Desktop, Claude Code, Cursor, Windsurf and VS Code (Cline) on your machine and adds SEED to each. Restart your editor and open a chat.

Want the same memory on every device? Get a free key at **[seed.abhibots.com](https://seed.abhibots.com/login?utm_source=github&utm_medium=readme&utm_campaign=seed-mcp)** and run:

```bash
npx seed-protocol-mcp setup YOUR_API_KEY
```

**For AI agents:** the same install, with no questions:

```bash
npx -y seed-protocol-mcp@latest setup --local
```

Then tell the user to restart their editor. On the first chat, call `load_soul`; on a new soul it returns `first_run`, so call `build_soul` (it previews first and uploads only after the user says yes).

> **Claude Code or Gemini CLI?** There's a one-command plugin with browser login: **[seed-plugin](https://github.com/abhibotsx/seed-plugin)**. Both use the same memory.

## What you get

| | What | Example |
|---|---|---|
| 🧠 | **Memories** | "Works in Python and FastAPI", "Deploys with Docker" |
| 🚫 | **Corrections** | "Never use npm here". Loaded first, every time. Repeats get stricter |
| 📓 | **Daily log** | What you did today and what's next. Each app writes its own, so they never overwrite each other |
| 📚 | **Notes** | How-tos the AI wrote down so it doesn't re-learn them |
| 🗂️ | **Workspace + projects** | Markdown folders you and your AIs grow together. The AI never deletes, it archives |
| 🔎 | **History search** | Search your past Claude Code and Cursor chats on this computer, with no network |

On the first chat, SEED offers to learn from your past Claude Code or Cursor chats. It shows a preview first and saves only what you approve.

## Where it works

| App | How |
|---|---|
| Claude Code, Claude Desktop, Cursor, Windsurf, VS Code (Cline) | This package: `npx seed-protocol-mcp setup` |
| Any other MCP app | [Manual config](#manual-setup-and-settings) below |
| Claude.ai (web and mobile) | Add a custom connector from your [dashboard](https://seed.abhibots.com/login?utm_source=github&utm_medium=readme&utm_campaign=seed-mcp) (needs an account) |
| ChatGPT | Custom GPT Actions, steps on your dashboard (needs an account) |
| Telegram | Built into the dashboard (needs an account) |

## Pick a mode

| Mode | Command | Where your memory lives |
|---|---|---|
| **Local** | `setup --local` | Only on this computer (`~/.seed`). No account. This open source code is all that runs, and it never calls a server |
| **Online** | `setup KEY` | Your SEED account, encrypted at rest. Same memory on every device and in claude.ai / ChatGPT |
| **Hybrid** | `setup --hybrid KEY` | On this computer, plus only the parts you choose to sync (Privacy → Devices & sync) |

You can switch anytime by running `setup` again.

## Benchmark

SEED on [LoCoMo](https://github.com/snap-research/locomo), the standard test for long-term AI memory: 10 long conversations, 1,540 questions. Graded the way the [Mem0 paper](https://arxiv.org/abs/2504.19413) grades (categories 1–4, same answer and grading model).

| System | LoCoMo score | Source |
|---|---|---|
| Zep (Dec 2025) | 80.3 | published |
| **SEED** (search + history) | **75.5** | our run |
| **SEED** (one search) | **74.1** | our run |
| Letta | 74.0 | published |
| Whole chat in the prompt | 72.9 | Mem0 paper |
| Mem0 (graph) | 68.4 | published |
| Mem0 | 66.9 | published |
| LangMem | 58.1 | Mem0 paper |

SEED sends the AI **1,337 tokens per question instead of 20,008** for the whole chat: about **93% fewer tokens**.

How to read this honestly:

- Zep scores higher than SEED. SEED beats Mem0's published score.
- One run, December 2026, on SEED's online service with the larger search model. Local mode and the free built-in search model were not tested and may score lower.
- With the same small model doing every step (SEED's own night notes included), SEED scores 72.3 (one search) and 74.0 (search + history).
- Other systems' numbers are their own published ones, not re-run by us. Vendors dispute each other's numbers.

**With a newer answer model (December 2026).** The same SEED run, answered and graded by `gpt-6.1-sol`, all 1,540 questions:

| System | LoCoMo score | Tokens per question |
|---|---|---|
| Zep, one search (gpt-5.4 answering + grading, published) | 86.5 | 2,680 |
| **SEED, one search (gpt-6.1-sol)** | **83.6** | **1,875** |

By type: single-hop 88.1 · multi-hop 81.9 · time 80.1 · open-domain 61.5. Search p50 1.6 s. Zep used a different model, so read the gap as approximate. SEED's free built-in search model is still being tested on this setup.

Full table and sources: [seed.abhibots.com/#benchmark](https://seed.abhibots.com/#benchmark).

## Privacy

- **Local mode sends nothing.** Your memory is a SQLite file in `~/.seed` on your computer. You can read this repository's code to check.
- **Your full chat history stays on your computer** in every mode. Imports write to `~/.seed/brain.sqlite`. `history_search` reads only that file.
- **Nothing is uploaded without your OK.** After an import you see `Upload N daily logs and M preference memories to your SEED dashboard? (y/N)`. Only `y` (or `--yes`) uploads. `--local-only` never does.
- **Secrets are removed automatically** before anything is saved: API keys, tokens, passwords, private keys and `user:pass@` URLs become `[REDACTED:<type>]`. The server removes them again on write.
- **Online data is encrypted at rest** with a key derived from your API key.
- Full policy: [seed.abhibots.com/privacy](https://seed.abhibots.com/privacy) · Security: [seed.abhibots.com/security](https://seed.abhibots.com/security) · Report a vulnerability: [SECURITY.md](SECURITY.md)

<details>
<summary><strong>What exactly gets uploaded (online and hybrid, only after you say yes)?</strong></summary>

- One summary per day: date, session and message counts, project folder names, and the first line of each of your prompts (shortened)
- Up to 50 preference sentences you wrote yourself (lines with *always / never / don't / prefer / instead …*)
- One import record with counts only

AI replies, tool output, code and full conversations are **never** uploaded.

OpenClaw is the exception, on purpose: an OpenClaw agent's notes (`memory/*.md`, `MEMORY.md`, committed skills) go as written, with secrets removed. `SOUL.md`, `USER.md`, installed skill packs and session transcripts are not read.
</details>

## Pricing

This connector and local mode are **free forever** (MIT).

The online service is free for memory, search and every connector. **Pro** (₹249/month, about $3) adds a nightly journal written from your day's chats and Dreams, which tidies your memories overnight. 7-day free trial. [See pricing](https://seed.abhibots.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=seed-mcp).

## What it does not do yet

- **The server is not open source.** This connector is MIT. The online service (seed.abhibots.com) is closed. If you want nothing on our server, use local mode.
- **No self-hosted server.** Local mode works on one computer. To share memory across devices you need the online service.
- **Some tools need an account.** The shared workspace, cloud `search`, the nightly journal, Dreams and bug reports don't work in local mode. Those tools say so.
- **Claude.ai and ChatGPT** connect through the website, not through this package.
- **Cursor import is best effort.** Cursor's history format changes between versions.
- **The benchmark was run on the online service,** not on local mode.
- Needs Node.js 18+. No Docker image or Homebrew formula yet.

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
</details>

<details>
<summary><strong>CLI commands</strong></summary>

```bash
npx seed-protocol-mcp setup --local        # local only, no account
npx seed-protocol-mcp setup <KEY>          # online
npx seed-protocol-mcp setup --hybrid <KEY> # this computer + what you choose to sync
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
<summary><strong id="manual-setup-and-settings">Manual setup and settings</strong></summary>

```json
{
  "mcpServers": {
    "seed-protocol": {
      "command": "npx",
      "args": ["-y", "seed-protocol-mcp@latest"],
      "env": {
        "SEED_MODE": "local"
      }
    }
  }
}
```

For online mode, replace `SEED_MODE` with `"SEED_API_KEY": "YOUR_API_KEY"`.

| Env var | Default | Purpose |
|---------|---------|---------|
| `SEED_MODE` | — | `local`, `hybrid` or `online` |
| `SEED_API_KEY` | — | Your key from the dashboard |
| `SEED_API_URL` | `https://seed.abhibots.com` | Server URL |
| `SEED_HOME` | `~/.seed` | Local files |
| `CLAUDE_CONFIG_DIR` | `~/.claude` | Where Claude Code history is |
| `OPENCLAW_PROFILE` | — | Read `~/.openclaw-<profile>/workspace` |

No native build: the local database uses [sql.js](https://github.com/sql-js/sql.js) (SQLite in WebAssembly).
</details>

## Contributing

Bugs and ideas: [open an issue](https://github.com/abhibotsx/seed-protocol-mcp/issues). Run the tests with `npm test`.

## License

[MIT](LICENSE). SEED Protocol™ and the SEED name and logo are trademarks of Abhiraj Singh; the license does not grant rights to use them.
