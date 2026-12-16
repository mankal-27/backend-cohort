// Puzzle 07: nested-immediate-and-timeout
// Concept: setTimeout(0) vs setImmediate from the main script is not guaranteed; from inside an I/O callback it is, and the phase you schedule FROM decides what runs in the same loop iteration.
//
// MY PREDICTION (kept exactly as I wrote it):
//   In Node.js, the event loop visits the timers phase (setTimeout, setInterval) before the check phase (setImmediate) in each loop iteration
//
// ACTUAL OUTPUT (from running `node 07-nested-immediate-and-timeout.js` on Node v26.10.0, 200 runs, same every time):
//   0. Sync Start
//   we are end game
//   1. Executing setImmediate
//   3. Executing Settimeout
//   4. Executing Inside Settimeout for setImmediate
//   2. Inside settimeout executing inside setImmediate
//
// RIGHT? partly   (right: the loop order is timers -> poll -> check, every iteration.
//                  wrong: that rule alone does not put "3" before "1". Here "1" runs first.)
//
// FIX NOTE (the snippet itself):
//   My first snippet scheduled the setImmediate and the setTimeout straight from the main script.
//   That is not deterministic: in 200 runs I saw 1,3,2,4 (183x), 3,1,4,2 (9x) and 1,3,4,2 (8x),
//   because it depends on whether the 1 ms timer is already due when the loop starts.
//   The nested idea is kept. Two changes make it the same on every run:
//     - both top-level calls now sit inside an fs.readFile callback (poll phase, I/O callback)
//     - the timeout inside the setImmediate now waits 50 ms instead of 0 ms
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      It prints "0. Sync Start", starts fs.readFile (the read runs on the thread pool), then prints
//      "we are end game". The nextTick queue and promise microtask queue are empty.
//   2. The read finishes and its callback runs in the poll phase. Inside it, Node registers
//      setImmediate "1" (check phase queue) and a 0 ms timer "3" (timers).
//   3. The poll phase is followed directly by the check phase, so "1" runs in this same iteration.
//      This is why setImmediate always beats setTimeout(0) when both are scheduled from an I/O callback.
//      "1" registers timer "2" for 50 ms from now.
//   4. Next iteration, timers phase: timer "3" is due (1 ms), timer "2" is not (50 ms), so only "3" prints.
//      "3" queues setImmediate "4". The check phase comes right after the timers phase,
//      so "4" prints in the same iteration.
//   5. About 50 ms later the timers phase runs "2". With a 0 ms timer, "2" could be due in the same
//      timers phase as "3" and print before "4"; the 50 ms gap removes that race.
//
// WHERE MY THINKING WENT WRONG:
//   My sentence is true, but it only says where the phases sit in one iteration. I used it as if it
//   proved "timeout always before immediate". A timer runs only if it is DUE when the loop reaches the
//   timers phase, and from an I/O callback the check phase is reached before the next timers phase.
//   The guaranteed facts: "4" comes after "3", and "2" comes after "1".
//
// RULE TO REMEMBER:
//   Inside an I/O callback setImmediate always runs before setTimeout(0); from the main script the order
//   depends on timing; a setImmediate queued from a timer runs in the same iteration, and a setTimeout
//   queued from the check phase waits for the next one.
//
// READ (official docs for exactly this concept):
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - setImmediate (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-setimmediate
//   - Timers API: https://nodejs.org/api/timers.html
//   - fs.readFile: https://nodejs.org/api/fs.html#fsreadfilepath-options-callback

// --- snippet ---
const fs = require("fs");

console.log("0. Sync Start");

// FIX: top-level setTimeout/setImmediate order was timing dependent -> scheduled from an I/O callback, so it is fixed.
// Why: from the poll phase the check phase comes next, so setImmediate runs before any new timer. See: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
fs.readFile(__filename, () => {
  // check phase queue: runs in this same iteration
  setImmediate(() => {
    console.log("1. Executing setImmediate");
    // queued from the check phase: can only run in a LATER timers phase
    // FIX: 0 ms -> 50 ms. Why: with 0 ms it can be due together with timer "3" and race with "4".
    setTimeout(() => {
      console.log("2. Inside settimeout executing inside setImmediate");
    }, 50);
  });

  // timers phase of the next iteration
  setTimeout(() => {
    console.log("3. Executing Settimeout");
    // queued from the timers phase: check phase is next, so it runs in the same iteration
    setImmediate(() => {
      console.log("4. Executing Inside Settimeout for setImmediate");
    });
  }, 0);
});

console.log("we are end game");
