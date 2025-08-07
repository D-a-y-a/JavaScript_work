const math = {
    PI : 3.14,
    d : 4
}
math.PI = 3.14159265358
Object.freeze(math.PI)
// math>PI = 12 this will rise an error becouse you are dedeclaring the freesed object
console.log(math.PI);