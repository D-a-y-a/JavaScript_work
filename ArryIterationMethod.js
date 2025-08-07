arr = [1,2,3,4,5]
for (i = 0; i<arr.length; i++){
    console.log(arr[i])
}
arr.forEach((element,index) =>{
    console.log("index",index,"element",element)
})
arr1 = [21,22,23,34]
even = []
odd = []
arr1.forEach((element) =>{
    if (element % 2 == 0)
        even.push(element)
    else
        odd.push(element)
})
console.log("even",even,"odd",odd)
arr2 = [1,2,3,4,5]
res = arr2.reduce((add,ele) =>add+ele,0)
console.log(res)

arr3 = [1,2,3,4,5]
res1 = arr3.reduce((pro,ele) =>{return pro*ele},1)
console.log(res1)

arr4 = [1,2,3,4,5]
even = []
console.log("even",arr4.filter((ele) => ele%2 == 0))

aee5 = [1,2,3,4,5]
console.log("even",arr4.map((ele) => ele*ele))