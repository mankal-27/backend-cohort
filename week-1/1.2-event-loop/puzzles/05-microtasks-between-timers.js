// Puzzle 05: microtasks-between-timers
// Concept: Node drains the nextTick queue and the promise microtask queue after EACH timer callback, not after all timers in the phase have run.
//
// MY PREDICTION (kept exactly as I wrote it):
//   setTimeout runs after polling phase
//   next tick runs first before promise microtask
//
// ACTUAL OUTPUT (from running `node 05-microtasks-between-timers.js` on Node v26.10.0):
//   0. Start Sync
//   0.5 End Sync
//   1. SetTimeout inside process next Tick
//   2. SetTimeout inside Promise resolve
//
// RIGHT? partly   (right: the order 0, 0.5, 1, 2 matches what I listed afterwards.
//                  wrong: the timers phase comes BEFORE poll, and "nextTick before promise"
//                  does not decide anything here, see below. I marked it "no" myself.)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      It prints "0. Start Sync", registers timer 1 and timer 2 (both 0 ms), then prints "0.5 End Sync".
//      The nextTick queue and the promise microtask queue are both empty, because the nextTick and the
//      promise are only created inside the timer callbacks, which have not run yet.
//   2. The call stack is empty, so the event loop starts. It enters the timers phase first
//      (timers, then pending callbacks, then poll, then check). Both timers are due, so both run in this phase.
//   3. Timer 1 runs and queues a callback in the nextTick queue. When timer 1's callback returns,
//      Node drains the nextTick queue right away, so "1." prints.
//   4. Timer 2 runs and queues a callback in the promise microtask queue. When timer 2's callback returns,
//      Node drains the promise microtask queue, so "2." prints.
//   5. The two queues never held anything at the same time, so "nextTick before promise" was never tested.
//      Order 1, 2 comes from timer order (timer 1 was registered first), not from queue priority.
//
// WHERE MY THINKING WENT WRONG:
//   (a) I put setTimeout "after the polling phase". The timers phase comes first, then poll, then check.
//   (b) I used "nextTick before promise" to explain the output, but each microtask sat in a different
//       timer callback, so that rule did not apply. The rule that applies: the queues are drained after each
//       timer callback (Node 11+). Before Node 11 they were drained only after the whole timers phase.
//       This snippet prints the same four lines on both, so it can't prove which one happened.
//       I ran a variant that logs "timer 1" / "timer 2" at the top of each callback:
//         timer 1, tick from timer 1, timer 2, promise from timer 2
//       The microtask from timer 1 ran BEFORE timer 2 started.
//   (My own WHY, "nested nextTick drains at the microtask checkpoint before Timer 2 runs", was correct.)
//
// RULE TO REMEMBER:
//   In Node 11+, the nextTick queue and the promise microtask queue are drained after every single timer callback,
//   so a microtask queued in one timer runs before the next timer starts.
//
// READ (official docs for exactly this concept):
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Timers API: https://nodejs.org/api/timers.html
//   - Microtasks: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide

// --- snippet ---
console.log("0. Start Sync");

// timer 1: its nextTick runs as soon as this callback returns
setTimeout(() => {
  process.nextTick(() => {
    console.log("1. SetTimeout inside process next Tick");
  });
}, 0);

// timer 2: its promise callback runs as soon as this callback returns
setTimeout(() => {
  Promise.resolve().then(() => {
    console.log("2. SetTimeout inside Promise resolve");
  });
}, 0);

console.log("0.5 End Sync");
