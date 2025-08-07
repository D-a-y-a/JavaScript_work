let p1 = new Promise(function(resolve, reject){
    setTimeout(() =>{
        console.log("Fetching the data...")
        resolve('Images')
        //reject()
    },3000)
}).then((data)=>{
    console.log("Display",data)
}).then(()=>{
    console.log("Next step after then method displaying message")
}).catch(() =>{
    console.log("promise rejected")
})