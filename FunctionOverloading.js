function add(){
    console.log("This function will be errized from the allowcation block")
}
function add(a,b){
    console.log(a+b)
}
add()
add(2,3)
//Method overloading is aproccess of creating the multipe methods with the same method name and different patamether
//And omly last method only used other methods are useless
//So JS doese not sopport method overloading