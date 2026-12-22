---
key: BC-139
title: Review and close Class 1.3
epic: Class 1.3: The Node runtime: CommonJS vs ESM, V8, garbage collection, memory
type: Story
status: To Do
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

- [ ] Both import and require of the package work in a test script
- [ ] Heap grows steadily before the fix and stays flat after it
- [ ] README names the object type that leaked and its retainer
- [ ] Stretch goal attempted (optional): Run with --max-old-space-size=64 and capture the crash, then show the fix survives
- [ ] `npm test` passes
- [ ] `npm run done -- 1.3` run and pushed

## Definition of done

- [ ] Every acceptance criterion above is ticked
- [ ] `check` in Claude Code reports no bugs
- [ ] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-139])

## Activity
- 2026-12-22: Created
