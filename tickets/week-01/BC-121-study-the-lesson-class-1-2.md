---
key: BC-121
title: Study the lesson: Class 1.2
epic: Class 1.2: The event loop, microtasks and the libuv thread pool
type: Story
status: Done
priority: High
estimate: 1h
week: 1
folder: week-1/1.2-event-loop
---

# BC-121: Study the lesson: Class 1.2

**Epic:** Class 1.2: The event loop, microtasks and the libuv thread pool · **Type:** Story · **Priority:** High · **Estimate:** 1h

## Description

Learn the concepts behind Class 1.2: The event loop, microtasks and the libuv thread pool before writing code.

Read the lesson in the cohort tracker, one section at a time, and answer each "Check yourself" question before revealing it.

## Acceptance criteria

- [x] I can: name the event loop phases and what runs in each
- [x] I can: predict output order across timers, setImmediate, nextTick and promises
- [x] I can: know which operations use the libuv thread pool
- [x] I can: measure event loop lag and remove it with worker threads
- [x] Section read: One loop turn, phase by phase
- [x] Section read: Microtasks: the queues that cut in line
- [x] Section read: setTimeout(0) vs setImmediate
- [x] Section read: process.nextTick: powerful, easy to misuse
- [x] Section read: The libuv thread pool
- [x] Section read: Blocking the event loop, and measuring it
- [x] Section read: Fixing it: partition or offload
- [x] Section read: Common mistakes

## Read first (official docs)

- [Node: The event loop, timers and process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick)
- [Node: Understanding process.nextTick()](https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick)
- [Node: Understanding setImmediate()](https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate)
- [Node: Don't block the event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)
- [MDN: Using microtasks in JavaScript with queueMicrotask()](https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide)
- [Node API: worker_threads](https://nodejs.org/api/worker_threads.html)
- [Node API: perf_hooks](https://nodejs.org/api/perf_hooks.html)

## Definition of done

- [x] Every acceptance criterion above is ticked
- [x] `check` in Claude Code reports no bugs
- [x] Pushed: `npm run push -- "<what you did>"` (tags the commit [BC-121])

## Activity
- 2026-12-22: Imported as Done (class already marked done)
- 2026-12-22: Created
