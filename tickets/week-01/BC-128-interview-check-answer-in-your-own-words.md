---
key: BC-128
title: Interview check: answer in your own words
epic: Class 1.2: The event loop, microtasks and the libuv thread pool
type: Task
status: Done
priority: Medium
estimate: 30m
week: 1
folder: week-1/1.2-event-loop
---

# BC-128: Interview check: answer in your own words

**Epic:** Class 1.2: The event loop, microtasks and the libuv thread pool · **Type:** Task · **Priority:** Medium · **Estimate:** 30m

## Description

Answer the Class 1.2: The event loop, microtasks and the libuv thread pool interview questions in `week-1/1.2-event-loop/README.md`, without looking at notes first. Then compare with the docs and fix anything wrong.

## Acceptance criteria

- [x] Answered: In what order do setTimeout(fn, 0) and setImmediate(fn) run inside an fs callback, and why?
- [x] Answered: How can process.nextTick starve I/O?
- [x] Answered: Which Node operations run on the libuv thread pool?

## Read first (official docs)

- [Node: The event loop, timers and process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Node: Understanding process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick)
- [Node: Understanding setImmediate()](https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-128])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
