arr = [1,2,3,4,5]
duparr = arr
duparr[0] = 100
console.log(arr[0]) // duparr will not change becuse its an same object
realduparr = [...arr] // Now it will be unchanged
realduparr[1] = 200
console.log(realduparr)

var abc = {a : 1.1, b : 2.2, c : 3.3}; // we can do nested variable asignment also
const {a: x, b : y, c : z} = abc;
console.log(x,y,z);
a = 1;
b = 2;
[a, b] = [b, a];
console.log(a,b);
(() => {
    console.log("This is the function in the block () this is how you call it")
})();
s = [1,2,3,4,5];
[,, ...r] = s
console.log(r)
