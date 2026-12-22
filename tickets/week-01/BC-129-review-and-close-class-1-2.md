---
key: BC-129
title: Review and close Class 1.2
epic: Class 1.2: The event loop, microtasks and the libuv thread pool
type: Story
status: Done
priority: High
estimate: 30m
week: 1
folder: week-1/1.2-event-loop
---

# BC-129: Review and close Class 1.2

**Epic:** Class 1.2: The event loop, microtasks and the libuv thread pool · **Type:** Story · **Priority:** High · **Estimate:** 30m

## Description

Final review of Class 1.2: The event loop, microtasks and the libuv thread pool. Every item in the class "Done when" list must be true before this ticket is Done.

Type `review 1.2` in Claude Code, fix what it finds, then mark the class done and push.

## Acceptance criteria

- [x] 10 puzzles with written predictions and an explanation for every miss
- [x] Before/after numbers show /fast is no longer blocked
- [x] pbkdf2 timings show batches of 4 vs a single batch of 8
- [x] Stretch goal attempted (optional): Build a worker pool that reuses 4 workers instead of spawning one per request
- [x] `npm test` passes
- [x] `npm run done -- 1.2` run and pushed

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-129])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
