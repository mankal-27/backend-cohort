// Puzzle 06: async-await-ordering
// Concept: `await` splits an async function in two. The code after it resumes as a promise microtask, so it runs after the nextTick queue.
//
// MY PREDICTION (kept exactly as I wrote it):
//   when await a value inside a async function the rest of the function is resumed as a promise microtask
//
// ACTUAL OUTPUT (from running `node 06-async-await-ordering.js` on Node v26.10.0):
//   1. Start of Async / Await Call
//   2. Running inside async call
//   2.5 End sync
//   3. nextTick queued while run() was awaiting
//   4. Print value :  10
//
// RIGHT? yes   (my rule was correct. I did not predict where the nextTick lands relative to the resumed
//               function, but my own numbering 3 before 4 was right.)
//
// WHY, step by step:
//   1. The script runs on the call stack to completion (run-to-completion).
//      It prints "1." and calls run().
//   2. run() executes synchronously up to the first await, so "2." prints.
//      `await 10` wraps 10 in an already-resolved promise and queues the rest of run()
//      in the promise microtask queue. run() returns a pending promise to the caller.
//   3. Control is back in the main script. process.nextTick queues its callback in the nextTick queue.
//      Then "2.5" prints, and the script ends.
//   4. The call stack is empty, so Node drains the nextTick queue first: "3." prints.
//      The continuation of run() was queued EARLIER, but it is in the promise microtask queue,
//      which drains only after the nextTick queue is empty.
//   5. The promise microtask queue drains: run() resumes with val = 10, and "4." prints.
//
// WHERE MY THINKING WENT WRONG:
//   Nothing, correct. (Worth noting: the order of queueing does not decide the result.
//   The await continuation was queued before the nextTick, and it still ran after it.)
//
// RULE TO REMEMBER:
//   Code after an await runs as a promise microtask, so it always runs after the pending nextTick queue
//   has been drained, even if the await came first in the source.
//
// READ (official docs for exactly this concept):
//   - await: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await
//   - async function: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function
//   - process.nextTick (guide): https://nodejs.org/en/learn/asynchronous-work/understanding-processnexttick
//   - Microtasks: https://developer.mozilla.org/en-US/docs/Web/API/HTML_DOM_API/Microtask_guide

// --- snippet ---
console.log("1. Start of Async / Await Call");

async function run(params) {
  console.log("2. Running inside async call"); // sync: runs before the first await
  const val = await 10; // rest of run() is queued in the promise microtask queue
  console.log("4. Print value : ", val); // resumes after the nextTick queue is drained
}

run();

// queued AFTER the await, but in the nextTick queue, so it runs first
process.nextTick(() => {
  console.log("3. nextTick queued while run() was awaiting");
});

console.log("2.5 End sync");
