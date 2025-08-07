add()
add(1)
add(1,2,3,4,5,6)
function add(...arguments){
    console.log(arguments.reduce((sum, ele) => sum + ele,0));
    console.log(arguments)
}
//Spread operator can be used in any type of functions and can support all type of array methods