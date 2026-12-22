---
key: BC-123
title: lab/server.js: node:http server with /fast (returns at once) and /slow…
epic: Class 1.2: The event loop, microtasks and the libuv thread pool
type: Task
status: Done
priority: Medium
estimate: 30m
week: 1
folder: week-1/1.2-event-loop
---

# BC-123: lab/server.js: node:http server with /fast (returns at once) and /slow…

**Epic:** Class 1.2: The event loop, microtasks and the libuv thread pool · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Part of Class 1.2: The event loop, microtasks and the libuv thread pool.

**Do this:** lab/server.js: node:http server with /fast (returns at once) and /slow (computes fib(40) synchronously)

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
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-123])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
