function fetchuserdata(){
    return new Promise((resolve,reject)=>{
        setTimeout(() =>{
            console.log("Fetching User data")
            reject('user data Fetched')
        },3000)
    })
}
async function precessdata(){
    console.log("Data processing Started...")
    //fetchuserdata().then(()=>{console.log("Promise resolved")})
    let userdata = await fetchuserdata()
    console.log(userdata)
    console.log("Data proccess ended...")
}
precessdata()
console.log("other task")