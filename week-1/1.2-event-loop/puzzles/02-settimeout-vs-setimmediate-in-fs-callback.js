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
// RIGHT? yes / no
// yes
// WHY (required for every miss):
// First it let's run set immediate after polling and then set timeout is ran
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