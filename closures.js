function outer(){
    let count = 0;
    return{
        increment :function(){
            console.log(++count);
        },
        decrement :function(){
            console.log(--count);
        },
        reset :function(){
            count = 0;
            console.log(count);
        }
    }
}
outer() // its not gonna display any output becouse outer is returning
let counter = outer();
counter.increment();
counter.increment();
counter.decrement(); //closure helps to remember their lexical scope even ofter parent function has finished the execution
counter.reset();