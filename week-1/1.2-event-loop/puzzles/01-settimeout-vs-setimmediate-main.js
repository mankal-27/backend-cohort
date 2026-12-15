// Puzzle 01: settimeout-vs-setimmediate-main
//
// PREDICTION (write BEFORE running):
//   setImmediate runs first; setTimeout runs after setImmediate.
//
// ACTUAL (paste output):
//   Most runs (15 of 20) began with the immediates:
//     Set Immediate  1, Set Immediate  2, ... Set Immediate  10, Set Timeout 1, ...
//   But 5 of 20 began with a timeout. One run printed:
//     Set Timeout 1, Set Immediate  1, Set Immediate  2, Set Immediate  3, ...
//
// RIGHT? partly. Usually immediate first, but it is NOT guaranteed.
// WHY (required for every miss):
//   setTimeout(fn, 0) is clamped to 1ms. The loop starts in the timers phase.
//   If 1ms has already passed since the timer was scheduled, the timeout fires
//   first. If not, the loop moves on through poll to the check phase and the
//   immediates run first, and the timers wait for the next iteration.
//   Startup time and machine load decide which happens, so I can't rely on it.
//   Proof: adding a 5ms busy-wait (while (Date.now() - s < 5) {}) at the end
//   made the timeout fire first 10 of 10 times, because 1ms had definitely passed.
//   The mixed run (Timeout 1, then Immediates) happens when the first timer has
//   expired but the later ones have not.

// --- snippet ---
for(let i = 1; i <= 25; i++){
    setTimeout(() => {
        console.log('Set Timeout', i)
    }, 0)

    setImmediate(() => {
        console.log('Set Immediate ', i)
    })
}