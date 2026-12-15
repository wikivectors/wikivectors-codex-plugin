---
name: ask-wikipedia
description: Get a short, cited answer from current English Wikipedia via WikiVectors with exact revision permalinks and CC BY-SA 4.0 attribution.
---

# Ask Wikipedia

Answer the user's question using current English Wikipedia via the WikiVectors
MCP server.

If the user has not yet given a question, ask what question they want to look up
on Wikipedia before calling any tool.

## Steps

1. Call `answer_question` with `question` set to the user's question (or call
   `search_wikipedia` if the user is asking for a broader multi-paragraph
   overview).
2. Base your answer strictly on the returned Wikipedia passages. Do not add
   unverified facts from memory.
3. Lead with the concise direct answer, followed by 1–3 short supporting
   sentences.
4. Cite every source with its exact Wikipedia revision permalink
   (`[Title](permalink)`) and include Wikipedia **CC BY-SA 4.0** attribution.
5. If Wikipedia does not cover the answer (`answered: false` or empty search
   results), state that clearly instead of guessing.
