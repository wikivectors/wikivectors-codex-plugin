# WikiVectors Codex Plugin

Official OpenAI Codex plugin for [WikiVectors](https://wikivectors.com): current English Wikipedia updated within the hour, with exact revision permalinks and CC BY-SA 4.0 citations.

## Install

```bash
codex plugin marketplace add wikivectors/wikivectors-codex-plugin
codex plugin add wikivectors@wikivectors
```

## Authentication & safety

- Connects over Streamable HTTP + OAuth 2.1 (`ON_USE`) to `https://wikivectors.com/mcp/connect`.
- No API keys or secrets are stored in this plugin. Sign in with your email on first use (1,000 free searches/month, no credit card).
- Nine of the 11 MCP tools are strictly read-only. The two write tools (`watch_page` for registering an edit webhook, and `get_key` for emailing an API key approval link) are only called when you explicitly ask.

## Skills included

- `$wikivectors` — General Wikipedia research, tool selection, and exact revision citation rules.
- `$ask-wikipedia` — Short cited answer from current Wikipedia.
- `$search-wikipedia` — Hybrid keyword + semantic paragraph search.
- `$check-wikipedia-claims` — Batch fact-check of 1–10 claims in a verdict table.
- `$wikipedia-facts` — Structured infobox facts with name disambiguation.
- `$wikipedia-changes` — Recent edits and paragraph diffs over the last 30 days.

Full docs: [https://wikivectors.com/docs/mcp#codex-plugin](https://wikivectors.com/docs/mcp#codex-plugin)
