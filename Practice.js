function CheckType(value){
    if(Array.isArray(value)){
        return "this is an array"
    }
    else if(typeof value == "object" && value != Null){
        return "This is an object"
    }
    else {
        return "Nither"
    }
}
console.log(CheckType("fgh"))

let a = [11,12,13,14,15]
let sum = 0
console.log(a.forEach((ele)=>{sum = sum + ele}))
console.log(sum)

s = console.log(a.reduce((acc,ele)=>acc+ele,0))
console.log(s)