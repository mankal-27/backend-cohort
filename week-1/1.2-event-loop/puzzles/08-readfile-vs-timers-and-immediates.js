// Puzzle 08: readFile vs timers and immediates
// Concept: inside an I/O callback, setImmediate (check phase) always runs before setTimeout 0 (timers phase).
//
// MY PREDICTION (kept exactly as I wrote it):
//   fs file is i/o where set immediate is ran instant and the microtask later settimeout
//
// ACTUAL OUTPUT (from running `node 08-readfile-vs-timers-and-immediates.js` on Node v26.10.0):
//   2. Set Immediate inside fs
//   1. Inside Fs SetTimeout
//
// RIGHT? partly   (order of immediate then timeout is right; calling it a "microtask" is wrong, there is no microtask here)
//
// WHY, step by step:
//   1. Synchronously, the call stack runs fs.readFile and registers the callback, then the main script ends.
//      Nothing is in the nextTick queue or promise microtask queue.
//   2. The file read happens off the main thread (thread pool). When it finishes, the event loop runs my
//      callback in the poll phase.
//   3. Inside the callback, setTimeout(0) puts a timer in the timers queue (it is due in >= 1 ms),
//      and setImmediate puts a callback in the check phase queue. The callback then runs to completion.
//   4. After the poll phase, the loop moves on to the check phase, so the immediate runs now.
//   5. The timers phase only comes round again on the next loop iteration, so the timeout runs last.
//
// WHERE MY THINKING WENT WRONG:
//   I called the timeout/immediate pair a "microtask". Microtasks are the promise microtask queue (and nextTick),
//   drained right after the current operation. setImmediate is a macrotask in the check phase. The correct
//   rule: from the poll phase (an I/O callback), check comes before timers, so setImmediate wins every time.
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
  // Runs in the poll phase, after the file read completes
  setTimeout(() => {
    console.log('1. Inside Fs SetTimeout'); // timers phase: next loop iteration, so prints second
  }, 0);
  setImmediate(() => {
    console.log('2. Set Immediate inside fs'); // check phase: right after poll, so prints first
  });
});
