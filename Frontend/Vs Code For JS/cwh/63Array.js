let arr= [1,2,3,4,5];
console.log(arr);
console.log(arr.length);
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);
console.log(arr[5]);//undefined

arr[0]=10; // allowed // it replaces 1 with 10
console.log(arr);
console.log(arr.length); // length remains same
console.log(arr, typeof arr); // object

console.log(arr.toString()); // string

console.log(arr.join(" and ")); // string with and between elements

// We have added arr below in all console.log to show changes in arr after each operation

console.log(arr.pop(), arr); // removes last element and returns it

console.log(arr.push(6), arr); // adds 6 at last and returns new length

console.log(arr.shift(), arr); // removes first element and returns it
console.log(arr.unshift(0), arr); // adds 0 at first and returns new length

console.log(delete arr[0], arr); // deletes first element but does not change length

console.log(delete arr); //deletes whole array but does not change original array

//Array length remains change after delete operation but elements become empty

console.log(arr.splice(2,4)); // removes elements from index 2 to 4-1 and returns removed elements // changes original array

console.log(arr.splice(1,0,11,12)); // from index 1 remove 0 elements and add 11,12 at index 1 // changes original array

let brr= [11,12,13];
let crr= arr.concat(brr); // does not change original array
console.log(arr);
console.log(brr);
console.log(crr);

let drr= [7,8,9,10];
console.log(drr.reverse()); // changes original array
console.log(drr);

let err= [20,30,40,50];
console.log(err.sort()); // changes original array and sorts in ascending order by default
let frr= [3,6,1,8,4,2];
console.log(frr.sort()); // sorts as string by default
// for number sorting we have to provide function
console.log(frr.sort(function(a,b){return a-b})); // ascending order
console.log(frr.sort(function(a,b){return b-a})); // descending order

console.log(frr.slice(2)); // from index 2 to end // does not change original array
console.log(frr.slice(1,4)); // from index 1 to 4-1 // does not change original array
console.log(frr); // original array not changed

let grr= [1,2,3,4,5];
console.log(grr.splice(2)); // from index 2 to end // changes original array
console.log(grr);

let hrr= [1,2,3,4,5];
console.log(hrr.splice(1,3)); // from index 1 remove 3 elements // changes original array
console.log(hrr);

let irr= [1,2,3,4,5];
console.log(irr.splice(1,2,10,11,12)); // from index 1 remove 2 elements and add 10,11,12 at index 1 // changes original array
console.log(irr);

let jrr= [1,2,3,4,5];
console.log(jrr.splice(-2)); // from index -2 to end // changes original array
console.log(jrr);

let krr= [1,2,3,4,5];
console.log(krr.splice(1,-2)); // from index 1 remove length-2 elements // changes original array
console.log(krr);

let lrr= [1,2,3,4,5];
console.log(lrr.splice(-4,2)); // from index -4 remove 2 elements // changes original array
console.log(lrr);

let mrr= [1,2,3,4,5];
console.log(mrr.splice(-4,2,10,11,12)); // from index -4 remove 2 elements and add 10,11,12 at index -4 // changes original array
console.log(mrr);

let nrr= [1,2,3,4,5];
console.log(nrr.splice(-4,-2)); // from index -4 remove length-2 elements // changes original array
console.log(nrr);   

// array is mutable
// strings are immutable
// we can change array elements but cannot change string characters
// we can change whole string but cannot change single character of string
// we can use functions to change string and return new string