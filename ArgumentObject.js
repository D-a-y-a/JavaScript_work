function add(){
    sum = 0
    for (i = 0; i < arguments.length; i++){
        sum = sum + i
    }
    console.log(sum)
}
add()
add(1,2,3)
add(1,3,5,6)

let fun = () =>{
    console.log(arguments.length)
}


//Argument is not sopport for filter, map, reduce, foreach and arrow function