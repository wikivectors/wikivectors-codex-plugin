---
name: search-wikipedia
description: Search current English Wikipedia paragraphs by meaning and keywords via WikiVectors with exact revision permalinks.
---

# Search Wikipedia

Run a hybrid semantic + keyword search over current English Wikipedia using the
WikiVectors MCP server.

If the user has not yet given a query, ask what topic or question they want to
search for on Wikipedia before calling any tool.

## Steps

1. Call `search_wikipedia` with `query` set to the user's query (default
   `limit: 5`, or up to 10 if the user asks for broader coverage; pass
   `max_age_days` if they want recently updated articles only).
2. Present the most relevant paragraphs clearly, naming each article title,
   section heading, and short summary or exact quote from the returned text.
3. Link every result using its exact Wikipedia revision permalink
   (`[Title](permalink)`) and include Wikipedia **CC BY-SA 4.0** attribution.
4. If `results` is empty, try one clearer phrasing or call `search_wikipedia`
   with `min_match: 0` if appropriate; otherwise report that no matching
   Wikipedia paragraphs were found.
