function display(a){
    console.log(a);
}
function process(){
    console.log("processing Task")
}

try{
    display()
}
catch(e){
    console.log("Exception accure")
}
finally{
    console.log("Alwas executes")

}
process()

//catch() block will execute when exception accures
//finaly will allways executes 
//Exceptin handing is required to avoid sudden termination of code. sudden terminations other instruction will remaine unexecuted
//if we handle the exception forther exception will be executed