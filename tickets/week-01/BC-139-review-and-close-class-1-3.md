---
key: BC-139
title: Review and close Class 1.3
epic: Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory
type: Story
status: Done
priority: High
estimate: 30m
week: 1
folder: week-1/1.3-runtime
---

# BC-139: Review and close Class 1.3

**Epic:** Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 1.3` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [x] Both import and require of the package work in a test script
- [x] Heap grows steadily before the fix and stays flat after it
- [x] README names the object type that leaked and its retainer
- [x] Stretch goal attempted (optional): Run with --max-old-space-size=64 and capture the crash, then show the fix survives
- [x] `npm test` passes
- [x] `npm run done -- 1.3` run and pushed

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-139])

## Activity
- 2026-12-24: Done
- 2026-12-22: Created
