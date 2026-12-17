// Puzzle 01: settimeout-vs-setimmediate-main
// Concept: from the main script, setTimeout(fn, 0) vs setImmediate(fn) is NOT guaranteed; it depends on whether 1 ms has passed when the loop starts.
//
// MY PREDICTION (kept exactly as I wrote it):
//   setImmediate runs first; setTimeout runs after setImmediate.
//
// ACTUAL OUTPUT (from running `node 01-settimeout-vs-setimmediate-main.js` on Node v26.10.0, 40 runs):
//   Most runs (37 of 40):
//     Set Immediate 1, Set Immediate 2, ... Set Immediate 25, Set Timeout 1, Set Timeout 2, ... Set Timeout 25
//   Other runs (3 of 40) started with a timeout. Mixed runs also happen, with a few timeouts first and then the immediates:
//     Set Timeout 1, Set Immediate 1, Set Immediate 2, ...
//   (In 60 more runs, 3 had timeouts first: 1, 4 and 15 timeouts printed before the first immediate.)
//
// RIGHT? partly   (usually immediate first, but it is NOT guaranteed, so "runs first" as a rule is wrong)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      Each loop pass registers a timer (timers queue, due in >= 1 ms) and an immediate (check phase queue).
//      Nothing prints during the main script. The nextTick queue and promise microtask queue are empty.
//   2. The call stack is empty, so the event loop starts in the timers phase.
//      If >= 1 ms has passed since a timer was registered, that timer is due and runs first.
//      If not, the timers phase skips it.
//   3. The loop moves on through the poll phase (nothing to wait for) to the check phase,
//      so all 25 immediates run, in order.
//   4. The timers that were skipped run in the timers phase of the NEXT loop iteration.
//   5. Whether 1 ms has passed depends on process startup time and machine load, so the order is not reliable.
//      Timers registered early in the loop can be due while the later ones are not, which gives the mixed output.
//
// WHERE MY THINKING WENT WRONG:
//   I turned "usually" into "always". The loop does start at the timers phase, which is before check, so a due
//   timer wins. setTimeout(0) is really 1 ms, and whether it is due is a race against startup speed.
//   Proof I measured: a 5 ms busy-wait at the end of the script made the timeout print first in 20 of 20 runs,
//   because 1 ms had definitely passed.
//
// RULE TO REMEMBER:
//   From the main script, setTimeout(0) vs setImmediate has no guaranteed order; only inside an I/O callback
//   is setImmediate always first.
//
// READ (official docs for exactly this concept):
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - setImmediate (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate
//   - Timers API: https://nodejs.org/api/timers.html

// --- snippet ---
for (let i = 1; i <= 25; i++) {
  // timers queue: due after >= 1 ms, so it may or may not be due when the loop starts
  setTimeout(() => {
    console.log('Set Timeout', i);
  }, 0);

  // check phase queue: runs after poll in the first iteration
  setImmediate(() => {
    console.log('Set Immediate', i);
  });
}
