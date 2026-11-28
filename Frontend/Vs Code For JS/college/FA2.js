const students = [
    { id: 1, Name: "Amit", age: 21, course: "Computer Science"},
    { id: 2, Name: "Priya", age: 22, course: "Information Technology"}
];
let abc= document.getElementById("abc");

students.array.forEach(element => {
    

let s1= document.createElement("p");
let s2= document.createElement("p");
let s3= document.createElement("p");
let s4= document.createElement("p");
let xyz= document.createElement("button");

s1.textContent=element.id;
s2.textContent=element.course;
s3.textContent=element.age;
s4.textContent=element.Name;


});