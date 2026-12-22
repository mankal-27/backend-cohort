---
key: BC-122
title: puzzles/: write 10 snippets mixing setTimeout, setImmediate, nextTick…
epic: Class 1.2: The event loop, microtasks and the libuv thread pool
type: Task
status: Done
priority: High
estimate: 30m
week: 1
folder: week-1/1.2-event-loop
---

# BC-122: puzzles/: write 10 snippets mixing setTimeout, setImmediate, nextTick…

**Epic:** Class 1.2: The event loop, microtasks and the libuv thread pool · **Type:** Task · **Priority:** High · **Estimate:** 30m

## Description

Part of Class 1.2: The event loop, microtasks and the libuv thread pool.

**Do this:** puzzles/: write 10 snippets mixing setTimeout, setImmediate, nextTick, promises and fs.readFile. Write your prediction as a comment, then run and record whether you were right

**Assignment goal:** Predict-the-output puzzles, then an Event Loop Lab that measures blocking and fixes it.

Work in `week-1/1.2-event-loop`. Write the code yourself; use `check` in Claude Code when you want feedback.

## Acceptance criteria

- [x] The code for this step is in `week-1/1.2-event-loop` and runs without errors
- [x] Edge cases and errors are handled, not just the happy path
- [x] Any number or output this step produces is recorded in the README "My results" section

## Read first (official docs)

- [Node: The event loop, timers and process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Node: Understanding process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick)
- [Node: Understanding setImmediate()](https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-122])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
