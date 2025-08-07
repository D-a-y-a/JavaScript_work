//Synchcronus
console.log("Task1")
console.log("Long Task")
console.log("Other Task")
console.log("End Task")

//Asynchcronus
console.log("Task1")
setTimeout(()=>{
    console.log("Long Task")
},2000)
console.log("Other task")
console.log("End task")
