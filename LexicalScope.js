let g = 300
function outer(){
    let o = 200
    console.log("variable o inside the outer function",o)
    console.log("variable g inside the outer function",g)
    //console.log("variable i inside the outer function",i)

    function inner(){
        var i = 100
        console.log("variable i inside the inner function ",i)
        console.log("variable o inside the inner function ",o)
        console.log("variable g inside the inner function ",g)
    }
    inner()
}

outer()