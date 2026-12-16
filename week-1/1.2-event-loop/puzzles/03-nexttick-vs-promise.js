// Puzzle 03: nexttick-vs-promise
// Concept: after the current operation, Node drains the nextTick queue completely, then the promise microtask queue.
//
// MY PREDICTION (kept exactly as I wrote it):
//   nexttick runs before promises
//
// ACTUAL OUTPUT (from running `node 03-nexttick-vs-promise.js` on Node v26.10.0):
//   Process next tick
//   Promise resolve
//
// RIGHT? yes   (nextTick ran first, even though the promise was scheduled first in the source)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      Line 41 queues a callback in the promise microtask queue.
//      Line 42 queues a callback in the nextTick queue.
//      Nothing has printed yet, because both callbacks are only queued.
//   2. The call stack is now empty, so Node drains the queues before it returns to the event loop.
//      It drains the nextTick queue first, so "Process next tick" prints.
//   3. Only when the nextTick queue is empty does Node drain the promise microtask queue,
//      so "Promise resolve" prints.
//   4. Source order does not matter here. The promise was queued first, but the queues have a fixed order:
//      nextTick queue, then promise microtask queue.
//
// WHERE MY THINKING WENT WRONG:
//   Nothing, correct. (My first WHY said nextTick runs "in every fresh event loop".
//   That was wrong. It does not wait for a new loop iteration. It runs as soon as the
//   current operation finishes, before the event loop continues to its next phase.)
//
// RULE TO REMEMBER:
//   After the current operation, Node empties the nextTick queue first and the promise microtask queue second,
//   and both run before the event loop moves on to timers, poll or check.
//
// READ (official docs for exactly this concept):
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - Microtasks: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide

// --- snippet ---
// The promise is scheduled FIRST on purpose, to show that source order does not decide the result.
Promise.resolve().then(() => console.log("Promise resolve")); // goes in the promise microtask queue
process.nextTick(() => console.log("Process next tick")); // goes in the nextTick queue, drained first
