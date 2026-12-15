# WikiVectors plugin for OpenAI Codex

Give OpenAI Codex current English Wikipedia — updated within the hour — with exact revision permalinks and CC BY-SA 4.0 citations.

This official plugin and Git marketplace bundles:

- **WikiVectors MCP server** (`https://wikivectors.com/mcp/connect`, Streamable HTTP + OAuth 2.1 sign-in with email; 1,000 free searches/month, no credit card) exposing all 11 MCP tools.
- **Bundled `wikivectors` Agent Skill** teaching Codex when to look up Wikipedia facts, which tool to call, and how to cite exact Wikipedia revisions without guessing.
- **Five workflow skills** ready out of the box:
  - `$ask-wikipedia` — Short, cited answer from current Wikipedia.
  - `$search-wikipedia` — Hybrid semantic + keyword search over Wikipedia paragraphs.
  - `$check-wikipedia-claims` — Fact-check 1–10 claims in a structured verdict table.
  - `$wikipedia-facts` — Structured infobox facts (with name disambiguation).
  - `$wikipedia-changes` — Recent Wikipedia edits and paragraph diffs.

## Install

```bash
codex plugin marketplace add wikivectors/wikivectors-codex-plugin
codex plugin add wikivectors@wikivectors
```

Then sign in once when prompted (or run `codex mcp login wikivectors`) using your email — we send a one-click Allow link (1,000 free searches/month, no card).

In the Codex app, choose **Add plugin marketplace** and enter `wikivectors/wikivectors-codex-plugin` (branch `main`), then install **WikiVectors**.

### Prefer a direct API key (headless / SSH / CI)?

Skip OAuth and connect directly with a key from [wikivectors.com/account](https://wikivectors.com/account):

```bash
export WIKIVECTORS_KEY=wv_live_…
codex mcp add wikivectors --url https://wikivectors.com/mcp \
  --bearer-token-env-var WIKIVECTORS_KEY
```

Or try local stdio MCP with no key (500 free tries/hour for `search_wikipedia` and `get_pages`):

```bash
codex mcp add wikivectors -- npx -y wikivectors
```

## MCP tools included

| Tool | Description |
| --- | --- |
| `search_wikipedia` | Hybrid keyword + meaning search over Wikipedia paragraphs |
| `answer_question` | Short cited answer or batch typed `checks` (1–10 claims) |
| `get_pages` | Fetch 1–20 pages by title, Wikidata ID, or page ID (`full`, `as_of`) |
| `get_page_facts` | Structured infobox facts (optional `as_of` date) |
| `get_page_tables` | Structured wikitables (columns, rows, notes) |
| `identify` | Disambiguate a person, place, or organization name |
| `find_titles` | List article titles by prefix or wildcard pattern |
| `find_similar` | Find semantically related Wikipedia pages |
| `changes_since` | Recent edits, moves, and deletes with paragraph diffs and `diff_url` |
| `watch_page` | Register an HTTPS webhook callback when a page or pattern changes |
| `get_key` | Start an email approval flow for a free API key |

## Verify locally

```bash
node --test tests/plugin.test.mjs
```

## Links

- Documentation: [https://wikivectors.com/docs/mcp#codex-plugin](https://wikivectors.com/docs/mcp#codex-plugin)
- Account & API keys: [https://wikivectors.com/account](https://wikivectors.com/account)
- Status & freshness: [https://wikivectors.com/status](https://wikivectors.com/status)
- Privacy policy: [https://wikivectors.com/privacy](https://wikivectors.com/privacy)
- Terms of service: [https://wikivectors.com/terms](https://wikivectors.com/terms)
- License: MIT (Wikipedia text is CC BY-SA 4.0)
