console.log("start")
setTimeout(() => {
    console.log("Timeout")
})
setImmediate(() => {
    console.log("Immediate")
})
process.nextTick(() => {
    console.log("Next Tick")
})
console.log("end")