---
name: wikipedia-changes
description: Check recent Wikipedia edits and paragraph-level diffs for a page, title prefix, or wildcard pattern.
---

# Recent Wikipedia Changes

Check recent English Wikipedia edits (last 30 days) via the WikiVectors MCP
server.

If the user has not yet specified what to check, ask which page title(s), title
prefix, or wildcard pattern (such as `2026 in *`) they want to inspect before
calling any tool.

## Steps

1. Choose the right `changes_since` filter from the user's request:
   - Contains `*`: pass `pattern` (for example, `2026 in *`).
   - Explicitly asks for a prefix: pass `prefix`.
   - One or more page titles (separated by `|` or `,`): pass `pages` (if a
     name is ambiguous, resolve it with `identify` first).
2. Call `changes_since` (pass `since` if the user specified a date or window;
   otherwise default to the last 24 hours, or widen to 7 days if nothing
   changed in 24 hours and say so).
3. Summarize each change in chronological order: article title, change kind
   (`created`, `edited`, `moved`, `deleted`), timestamp, key added/changed/removed
   paragraphs (or note when `text_changed: false`), and clickable `diff_url`.
4. Never fabricate edits that are not in the returned change feed, and include
   Wikipedia **CC BY-SA 4.0** attribution.
