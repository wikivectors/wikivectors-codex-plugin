---
name: wikipedia-facts
description: Look up structured Wikipedia infobox facts for a person, place, or organization, with name disambiguation.
---

# Wikipedia Infobox Facts

Fetch structured infobox facts from current English Wikipedia using WikiVectors.

If the user has not yet specified a Wikipedia page or entity name, ask which
page or entity they want facts for before calling any tool.

## Steps

1. If the name looks ambiguous or includes a hint (for example,
   `"Michael Jordan, machine learning professor"`), call `identify` first and
   use `match.title` when `sure` is `true` (or show `candidates` and ask if
   ambiguous).
2. Call `get_page_facts` with the resolved title (or the user's input directly
   when it is already an unambiguous title or Wikipedia URL; pass `as_of` if
   they asked for a historical date).
3. If `status` is `pending`, wait a moment and retry once; if `status` is
   `none` (no infobox on the page), fall back to `get_pages` for the opening
   summary and note that the article has no infobox.
4. Present the facts cleanly grouped by section/label without inventing values.
5. Cite the article's exact revision permalink (`[Title](permalink)`) and
   include Wikipedia **CC BY-SA 4.0** attribution.
