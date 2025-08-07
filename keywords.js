// can be accessed anywhere and can be reinitialized anywhere(Functional scope or not block scope)
{
var a = 10;
a = 100;
console.log(a);
}
console.log(a);
//can be accessed only in side the same block and reinitialized(Block Scope)
{
    let b = 10;
    b = 200;
    console.log(b);
}
//console.log(b)//Error
// can not be reinitialized and accessed outside the block(Block Scope)
{
    const c = 10;
    //c = 200//Error
    console.log(c);
}
//console.log(c)//Error