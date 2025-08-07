let arr =[10,20,30]
arr.push(40) // Adds from the beggining 
arr.pop() // remove from the last eleent of the array
arr.unshift(5) // adds the element from the biggening 
arr.unshift(9)
console.log(arr)
arr.shift()// remov from the first element of the array
console.log(arr)
arr[5] = 100
console.log(arr)
//splice(startdeleting,stopcount from startingdeletion,addingelements 1--n)
let arr1 = [1,2,3,4,5]
a = arr1.splice(2,3,100,200,300)
console.log(arr1)
console.log(a)
//slicing(start, stop)
let arr2 = [1,2,3,4,5]
a = arr2.slice(1,3)
console.log(a)
console.log(arr2.indexOf(3))
console.log(arr2.includes(3))
fuck = ['Y','O','U']
fuck.pop(0)// 0 don't work
console.log(fuck)
console.log(+true+true);
function fun(ch){
switch(ch){
    case 1:
    case 2:
    case 3:
        console.log("Data")
        break;
    default:
        console.log("None")
}}
fun(3)

