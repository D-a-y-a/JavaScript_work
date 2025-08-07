let p1 = new Promise((resolve, reject)=>{
    setTimeout(()=>{
        console.log("Promise resolved")
        resolve();
    },3000)
})
async function task(){
    console.log("In1")
    //p1.then(() =>{console.log("In2")})
    await p1;
    console.log("In3")
}
task()
console.log("other task")