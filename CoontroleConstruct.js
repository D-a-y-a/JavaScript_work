let age = 12
if (age > 18 && age < 65){
    console.log("Audult")
}
if (age < 18 && age > 0){
    console.log("Child")
}
if (age > 65){
    console.log("Senear")
}
switch(age){
    case 20:
        console.log("20")
    case 30:
        console.log("30")
    default:
        console.log("Wrong")
}
arr = [11,12,13,14,15]

for (i in arr){
    console.log(i)
}
for (i of arr){
    console.log(i)
}

let c = 1
while(c<10){
    console.log(c)
    c++
}

let v = 0
do{
    console.log(v)
    v++
}while(v<10)

console.log(arr)
console.log(arr)
const a = 1
const b = 2
console.log(a,b)