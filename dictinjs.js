dict = {
    "k" : "One",
    2 : "Tow",
    3 : "Three",
    4 : "Four",
    5 : "Five",
    "six" : [null, 6]}
console.log(dict.k)
console.log(dict[2])
dict[3] = "threee"
console.log(dict[3])
delete dict[3]
console.log(dict.hasOwnProperty("k"))
console.log("k" in dict)
console.log(dict)
// And you can do nested dict
