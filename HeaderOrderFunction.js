function greet(name) {
    let n = 1;
    console.log("hello", name);
}

function processgreet(callback) {  
    console.log(callback); 
    callback('Akash');  
}

processgreet(greet);
console.log(greet);


//The function that accept the argument as another function heigher order function and also callback function
//example: foreach, reduce, addeventlistner, 
