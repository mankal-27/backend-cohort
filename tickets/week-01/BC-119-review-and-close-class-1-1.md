---
key: BC-119
title: Review and close Class 1.1
epic: Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await
type: Story
status: Done
priority: High
estimate: 30m
week: 1
folder: week-1/1.1-async
---

# BC-119: Review and close Class 1.1

**Epic:** Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 1.1: Async JavaScript: call stack, callbacks, promises, async/await. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 1.1` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [x] Sequential run prints about 900 ms and Promise.all about 300 ms
- [x] retry succeeds against a function that fails twice, then succeeds
- [x] retry rethrows the final error after the last attempt
- [x] withTimeout rejects with a named error class
- [x] No unhandled rejection warnings when you run any script
- [x] Stretch goal attempted (optional): promisePool(tasks, limit): run 100 tasks with at most 5 in flight
- [x] `npm test` passes
- [x] `npm run done -- 1.1` run and pushed

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-119])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
