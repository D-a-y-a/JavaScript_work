//Function declaration
function greet(name){
    console.log("HElo ",name);
}
//Function expression
greet("Priya");
var greet2 = function(name){
    console.log("Hello "+name);
}
greet2("Neha");

//Arrow function
var greet3 = (name) =>{
    console.log("Hello "+name);
}
greet3("kavya")

var a = 10;
function func(){
    a += 1;
}
func()
console.log(a);