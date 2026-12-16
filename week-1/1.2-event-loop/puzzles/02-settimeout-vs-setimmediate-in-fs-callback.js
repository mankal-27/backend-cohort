// Puzzle 02: settimeout-vs-setimmediate-in-fs-callback
//
// PREDICTION (write BEFORE running):
// setImmediate will run first then settimeout 
//   
//
// ACTUAL (paste output):
// SetImmediate
// SetTimeOut
//
// RIGHT? yes 
// WHY (required for every miss):

// The callback readfile function runs in polling phase
// setimmediate waits for check which comes just after poll phase and runs immediately
// setTimeout will wait till the timer runs out 
// timers → pending → idle/prepare → poll → check → close → (next iteration) timers
// --- snippet ---

const fs = require('node:fs')

fs.readFile(__filename, () => {
    setTimeout(() => {
        console.log("SetTimeOut")
    }, 0)
    setImmediate(() => {
        console.log("SetImmediate")
    })
})