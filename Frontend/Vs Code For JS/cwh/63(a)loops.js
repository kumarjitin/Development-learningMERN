let a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
// for (let i = 0; i < a.length; i++) {
//     console.log(a[i]);
// }
a.forEach((value, index, array) => {
    console.log(value, index, array);
});
// forEach takes a function as input and calls that function for each element in the array 
let obj = { 
    a: 1,
    b: 2,
    c: 3,
    d: 4,
    e: 5
}
for (const key in obj) {
    if (obj.hasOwnProperty.call(obj, key)) {
        const element = obj[key];
        console.log(element);
    }
} // for in loop is used to iterate over the properties of an object

for (const iterator of a) {   
    console.log(iterator);
} // for of loop is used to iterate over the values of an iterable object like array, string etc.
for (const value of a) {   
    console.log(iterator);
} 
for (const element of a) {   
    console.log(iterator);
} // we can use any name instead of iterator, value, element