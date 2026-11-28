let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// let newarr = [];

// for (let i = 0; i < arr.length; i++) {
//     newarr.push(arr[i] * arr[i]);//squaring of each element
// }

//alternative to above code using map

let newArr = arr.map((e) => { return e ** 2; })
console.log(newArr);

let newarr = arr.map(function (value, index, array) {
    return value * value;
    // return value*2;
    // return value+2;
    // return value/2;
    // return value-2;
    // return index;
    // return array;
});
console.log(arr);
console.log(newarr);
// map function takes a function as input and calls that function for each element in the array and returns a new array

const greaterThanSeven = (e) => {
    if (e > 7) {
         return true 
    }
    else { return false }
};
newArr = arr.filter((e) => { return e % 2 == 0 });

//Reduce method
let arr2 = [1, 2, 3, 4, 5];
const red = () => { return a*b; }

console.log(arr2.reduce((a, b))); // by default it takes first two elements and applies the function