let a = " Harry";
console.log(a.length);
console.log(a[0]);
console.log(a[1]);
console.log(a[2]);
console.log(a[3]);
console.log(a[4]);
console.log(a[5]);
console.log(a[6]);//undefined

// a[0]="h" // not allowed
a = "harry"; // allowed
console.log(a);

let name1 = "harry";
let name2 = "rohan";
console.log("His name is " + name1 + " and his friend is " + name2);
console.log(`His name is ${name1} and his friend is ${name2}`); //template literal //format --> format --> console.log(`string ${variable}`) and ` is above ~ tilda sign not comma
// ` with this we can use " " and ' ' both in string

console.log("His name is " + name1.trim() + " and his friend is " + name2.trim());

let b = "Shivam";
console.log(b.toUpperCase()); // () requred as it is a function
console.log(b.toLowerCase()); // () requred as it is a function
console.log(b.length); // it is a not function
console.log(b.slice(2, 5)); // function // 2 se start hoke 5 se pehle tk lega
console.log(b.replace("Sh", "77"));
// case sensitive 
let c = "shivam";
console.log(c);
console.log(c.trim());// removes extra spaces 
console.log(c.concat(a, "Aishwarya", "Rahul", "Priya")); //concat function

// Original string not changed
//steings are immutable
console.log(c);