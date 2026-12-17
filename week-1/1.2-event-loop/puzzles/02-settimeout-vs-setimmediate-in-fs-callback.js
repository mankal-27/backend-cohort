// Puzzle 02: settimeout-vs-setimmediate-in-fs-callback
// Concept: inside an I/O callback (poll phase), setImmediate (check phase) always runs before setTimeout 0 (timers phase).
//
// MY PREDICTION (kept exactly as I wrote it):
//   setImmediate will run first then settimeout
//
// ACTUAL OUTPUT (from running `node 02-settimeout-vs-setimmediate-in-fs-callback.js` on Node v26.10.0, 40 runs, same every time):
//   SetImmediate
//   SetTimeOut
//
// RIGHT? yes   (and it is guaranteed here, unlike in puzzle 01)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      fs.readFile hands the read to the thread pool and registers my callback. The main script ends.
//      The nextTick queue and promise microtask queue are empty.
//   2. The read finishes off the main thread. The event loop runs my callback in the poll phase.
//   3. Inside the callback, setTimeout(0) puts a timer in the timers queue (due in >= 1 ms),
//      and setImmediate puts a callback in the check phase queue. The callback then runs to completion.
//   4. After the poll phase, the loop goes to the check phase, so the immediate runs now: "SetImmediate".
//   5. The timers phase only comes round again on the NEXT loop iteration, so "SetTimeOut" prints last.
//   6. Phase order each iteration: timers -> pending -> idle/prepare -> poll -> check -> close.
//
// WHERE MY THINKING WENT WRONG:
//   Nothing, correct. (Worth adding: my phase list was right. The reason the order is guaranteed here and not in
//   puzzle 01 is where the calls are made from. From the poll phase, check is the very next phase, so no timer
//   can run in between. From the main script, the loop starts at timers, so a due timer can win.)
//
// RULE TO REMEMBER:
//   Inside an I/O callback, setImmediate always fires before setTimeout(0), because the loop goes poll -> check
//   before it wraps back around to timers.
//
// READ (official docs for exactly this concept):
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - setImmediate (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate
//   - Timers API: https://nodejs.org/api/timers.html

// --- snippet ---
const fs = require('node:fs');

fs.readFile(__filename, () => {
  // runs in the poll phase, after the file read completes
  setTimeout(() => {
    console.log('SetTimeOut'); // timers phase: next loop iteration, so it prints second
  }, 0);
  setImmediate(() => {
    console.log('SetImmediate'); // check phase: right after poll, so it prints first
  });
});
