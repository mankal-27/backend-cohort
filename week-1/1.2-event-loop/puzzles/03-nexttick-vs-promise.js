// Puzzle 03: nexttick-vs-promise
//
// PREDICTION (write BEFORE running):
// nexttick runs before promises
//
// ACTUAL (paste output):
// Process next tick
// Promise resolve 


// RIGHT? yes 
// WHY (required for every miss):
// node empties process.nextTick in every fresh event loop first then take care of promises
// After the current operation finishes, Node drains the nextTick queue and then the promise microtask queue, before it goes back to the event loop
//  the nextTick queue and the promise (microtask) queue - nexttick is drained first 
// --- snippet ---

Promise.resolve().then(() => console.log("Promise resolve "));
process.nextTick(() => console.log("Process next tick"))