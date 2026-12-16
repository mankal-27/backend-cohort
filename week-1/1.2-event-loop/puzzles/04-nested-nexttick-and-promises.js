// Puzzle 04: nested-nexttick-and-promises
// Concept: Node drains the nextTick queue, then the WHOLE promise microtask queue (including promises added while draining), and only then re-checks the nextTick queue.
//
// MY PREDICTION (kept exactly as I wrote it):
//   under nested nextick inside promise first will resolve nexttick and then promise microtask
//   (My numbered labels in the snippet were my expected order: 0, 0.5, 1, 2, 3, 4, 5, 6, 7.)
//
// ACTUAL OUTPUT (from running `node 04-nested-nexttick-and-promises.js` on Node v26.10.0):
//   0. Start Sync
//   0.5 End (sync)
//   1. nextTick A (outer)
//   2. End of nextTick A (sync)
//   4. Promise B (outer)
//   3. Promise inside nextTick A
//   6. nextTick inside Promise B
//   5. nextTick inside Promise (from nextTick A)
//   7. Promise inside nextTick (from Promise B)
//
// RIGHT? no   (right: sync logs first, then nextTick A before any promise. Wrong: 4 ran before 3, and 6 ran before 5.)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      It prints "0. Start Sync", queues nextTick A in the nextTick queue,
//      queues Promise B in the promise microtask queue, then prints "0.5 End (sync)".
//   2. The call stack is empty, so Node drains the nextTick queue first.
//      nextTick A prints "1." and queues "Promise inside nextTick A" in the promise microtask queue.
//      That new promise goes BEHIND Promise B, because the queue is first in, first out.
//      Then "2." prints, because the rest of nextTick A is still synchronous code.
//   3. The nextTick queue is now empty, so Node drains the promise microtask queue.
//      Promise B is first in line, so "4." prints. It queues nextTick "6" in the nextTick queue.
//   4. Node is still draining the promise microtask queue. It does not stop to run the new nextTick.
//      The next promise callback runs, so "3." prints. It queues nextTick "5" behind nextTick "6".
//   5. The promise microtask queue is empty, so Node checks the nextTick queue again.
//      It drains it in order: "6." prints (and queues a promise), then "5." prints.
//   6. Node checks the promise microtask queue once more, and "7." prints.
//      Both queues are empty, so the event loop continues.
//
// WHERE MY THINKING WENT WRONG:
//   I expected the order to follow the order in which I wrote the callbacks (3 before 4, 5 before 6).
//   The real rule: the queues are first in, first out, and a queue keeps draining until it is empty,
//   including callbacks added while it drains. Promise B was queued by the sync code, so it was already
//   waiting before "3." was added. A nextTick queued from inside a promise callback has to wait
//   until the whole promise microtask queue is empty.
//
// RULE TO REMEMBER:
//   Node empties the nextTick queue, then the promise microtask queue until it is completely empty (new promises
//   included), and only then looks at the nextTick queue again, repeating until both are empty.
//
// READ (official docs for exactly this concept):
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Event loop phases: https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick
//   - process.nextTick (API): https://nodejs.org/api/process.html#processnexttickcallback-args
//   - Microtasks: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide

// --- snippet ---
console.log("0. Start Sync");

// nextTick A: goes in the nextTick queue
process.nextTick(() => {
  console.log("1. nextTick A (outer)");
  // queued while the nextTick queue drains: lands BEHIND Promise B in the promise microtask queue
  Promise.resolve().then(() => {
    console.log("3. Promise inside nextTick A");
    // queued while the promise microtask queue drains: waits until that queue is empty
    process.nextTick(() => {
      console.log("5. nextTick inside Promise (from nextTick A)");
    });
  });
  console.log("2. End of nextTick A (sync)");
});

// Promise B: goes in the promise microtask queue, ahead of the promise queued inside nextTick A
Promise.resolve().then(() => {
  console.log("4. Promise B (outer)");
  // queued while the promise microtask queue drains: runs after that queue is empty
  process.nextTick(() => {
    console.log("6. nextTick inside Promise B");
    Promise.resolve().then(() => {
      console.log("7. Promise inside nextTick (from Promise B)");
    });
  });
});

console.log("0.5 End (sync)");
