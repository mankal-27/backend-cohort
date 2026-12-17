// Puzzle 09: nextTick starvation
// Concept: the nextTick queue is fully drained (even ticks added while draining) before the event loop moves on to any phase.
//
// MY PREDICTION (kept exactly as I wrote it):
//   settimeout and setImmediate will starve unless nexttick is completly executed
//
// ACTUAL OUTPUT (from running `node 09-nexttick-starvation.js` on Node v26.10.0):
//   0. Start Sync
//   0.5. End of cycle
//   1. nextTick iteration 1
//   2. nextTick iteration 2
//   3. nextTick iteration 3
//   4. nextTick iteration 4
//   5. nextTick iteration 5
//   then ONE of these two endings (30 runs: immediate first 23 times, timeout first 7 times):
//     A) SetImmediate callback, then Set Timeout callback
//     B) Set Timeout callback, then SetImmediate callback
//
// RIGHT? partly   (the starving part is right: all 5 ticks run before timeout and immediate. But my labels
//                  claimed immediate always runs before timeout, and that is not guaranteed here.)
//
// WHY, step by step:
//   1. The call stack runs the main script synchronously: logs "0. Start Sync", registers the timer
//      (timers queue) and the immediate (check phase queue), registers the first tick (nextTick queue),
//      then logs "0.5. End of cycle". Run-to-completion: nothing else can interrupt this.
//   2. The main script is done, so Node drains the nextTick queue BEFORE the event loop starts any phase.
//   3. starveStep runs and adds another tick to the nextTick queue. The queue is drained until it is empty,
//      so the newly added tick also runs right away. That repeats until count reaches 5.
//      (The promise microtask queue would drain right after, but this puzzle has no promises.)
//   4. Only now does the event loop start. The timers phase runs the timeout only if >= 1 ms has passed
//      since it was registered, and starting the loop can be faster or slower than that.
//      If 1 ms has passed: timeout (timers phase) runs, then immediate (check phase).
//      If not: the timers phase skips it, the check phase runs the immediate first, and the timeout runs next iteration.
//
// WHERE MY THINKING WENT WRONG:
//   Two things. (a) A 5-tick chain only delays the timer and immediate by microseconds, so it shows ordering,
//   not real starvation. Starvation needs a chain that never ends (or runs very long): then the event loop never
//   leaves the nextTick queue and no phase, including poll (I/O), ever runs. (b) From the main module,
//   setTimeout(0) vs setImmediate order is not guaranteed (it depends on process speed). Only inside an
//   I/O callback is immediate always first (see puzzle 08).
//
// RULE TO REMEMBER:
//   process.nextTick runs until its queue is empty before the event loop continues, so a tick that keeps
//   re-queuing itself starves timers, immediates and I/O.
//
// READ (official docs for exactly this concept):
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - process.nextTick (API): https://nodejs.org/api/process.html#processnexttickcallback-args

// --- snippet ---

console.log('0. Start Sync');

setTimeout(() => {
  console.log('Set Timeout callback'); // timers phase: runs only after the nextTick queue is empty
}, 0);

setImmediate(() => {
  console.log('SetImmediate callback'); // check phase: also after the nextTick queue is empty
});

let count = 0;
const maxCount = 5; // bounded on purpose: an endless chain would hang the process

function starveStep() {
  count++;
  console.log(`${count}. nextTick iteration ${count}`);

  if (count < maxCount) {
    process.nextTick(starveStep); // re-queues itself, so the queue is never empty until count hits 5
  }
}

process.nextTick(starveStep);

console.log('0.5. End of cycle');

// --- extra experiment (NOT part of my original; paste into a scratch file to try) ---
// Same idea with 2,000,000 ticks so the starvation is measurable. Measured on Node v26.10.0:
//   ticks done after 79 ms
//   timeout after 80 ms     (asked for 0 ms, waited ~80 ms: starved)
//   immediate after 80 ms
//
// const t0 = Date.now();
// setTimeout(() => console.log('timeout after', Date.now() - t0, 'ms'), 0);
// setImmediate(() => console.log('immediate after', Date.now() - t0, 'ms'));
// let n = 0;
// function step() {
//   if (++n < 2000000) process.nextTick(step);
//   else console.log('ticks done after', Date.now() - t0, 'ms');
// }
// process.nextTick(step);
