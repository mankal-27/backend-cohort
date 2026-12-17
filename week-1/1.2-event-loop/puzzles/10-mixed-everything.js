// Puzzle 10: mixed-everything
// Concept: sync code, then nextTick, then promise microtasks, then the loop phases (poll -> check -> timers), with the same microtask draining after each callback.
//
// MY PREDICTION (kept exactly as I wrote it):
//   0. start
//   0.5 End of sync
//   1. nextTick callback
//   2. Promise is resolved
//   5. Inside fs file function
//   10. end of fn function
//   6. nextTick callback
//   7. Promise is resolved
//   9. set Immediate execution
//   8. settimeout needs execution
//
// ACTUAL OUTPUT (from running `node 10-mixed-everything.js` on Node v26.10.0, 30 runs):
//   Most common (26 of 30):
//     0. start
//     0.5 End of sync
//     1. nextTick callback
//     2. Promise is resolved
//     5. Inside fs file function
//     10. end of fn function
//     6. nextTick callback
//     7. Promise is resolved
//     4. set Immediate execution
//     9. set Immediate execution
//     3. settimeout needs execution
//     8. settimeout needs execution
//   Other (4 of 30): the same, except "3. settimeout needs execution" prints right after "2." (before "5.").
//
// RIGHT? partly   (the order of everything I predicted is right, including the trap that "10" prints before
//                  "6" and "7". But the snippet now also has a top-level setTimeout (3) and setImmediate (4)
//                  that my prediction does not cover, and their order against "5" is not fixed.)
//
// WHY, step by step:
//   1. The call stack runs the main script synchronously: logs "0. start", puts a tick in the nextTick queue,
//      a .then in the promise microtask queue, a timer (3) in the timers queue, an immediate (4) in the check
//      queue, hands fs.readFile to the thread pool, then logs "0.5 End of sync". Run-to-completion.
//   2. The main script is finished, so Node drains the nextTick queue first ("1."), then the promise
//      microtask queue ("2.").
//   3. The event loop starts. In the timers phase, timer 3 runs only if >= 1 ms has passed since it was
//      registered. Usually it has not (26 of 30 runs), so it is skipped. Sometimes it has (4 of 30), and "3."
//      prints before "5.".
//   4. The poll phase waits for the file read. When it finishes, it runs my readFile callback: "5.", then it
//      registers a tick, a .then, a timer (8) and an immediate (9), then logs "10.". The callback runs to
//      completion, so 6 and 7 wait for it.
//   5. When the callback returns, the nextTick queue drains ("6."), then the promise microtask queue ("7.").
//      Microtasks drain after every callback, not only after the main script.
//   6. The loop moves from poll to the check phase. The check queue holds immediate 4 (registered first) and
//      immediate 9, so they print in that order.
//   7. The next loop iteration reaches the timers phase: "3." (if it did not run earlier), then "8.".
//
// WHERE MY THINKING WENT WRONG:
//   Nothing in the order I predicted. The gap is that I added the top-level 3 and 4 after writing the prediction.
//   Also: 9 before 8 is only guaranteed because both were scheduled inside an I/O callback (poll -> check -> timers).
//   A top-level setTimeout 0 vs setImmediate depends on how fast the process starts (see puzzle 09).
//
// RULE TO REMEMBER:
//   After each callback, Node drains nextTick, then promise microtasks, and only then moves to the next phase;
//   from the poll phase the next phase is check, so setImmediate beats setTimeout 0.
//
// READ (official docs for exactly this concept):
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Microtasks: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide

// --- snippet ---

const fs = require('node:fs');

console.log('0. start'); // sync: call stack

process.nextTick(() => {
  console.log('1. nextTick callback'); // nextTick queue: drains first after the main script
});

Promise.resolve().then(() => {
  console.log('2. Promise is resolved'); // promise microtask queue: drains after nextTick
});

setTimeout(() => {
  console.log('3. settimeout needs execution'); // timers phase: only if >= 1 ms has passed, so order vs 5 varies
}, 0);

setImmediate(() => {
  console.log('4. set Immediate execution'); // check phase: first immediate registered, runs after poll
});

fs.readFile(__filename, () => {
  // Runs in the poll phase, after the file read completes
  console.log('5. Inside fs file function');

  process.nextTick(() => {
    console.log('6. nextTick callback'); // after this callback returns
  });

  Promise.resolve().then(() => {
    console.log('7. Promise is resolved'); // right after the nextTick queue
  });

  setTimeout(() => {
    console.log('8. settimeout needs execution'); // timers phase: next loop iteration, so last
  }, 0);

  setImmediate(() => {
    console.log('9. set Immediate execution'); // check phase: right after poll
  });

  console.log('10. end of fn function'); // sync inside the callback: runs before 6 and 7
});

console.log('0.5 End of sync'); // sync: still before any queue drains
