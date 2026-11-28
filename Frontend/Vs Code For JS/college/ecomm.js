const student = [
    { id: 1, name: "Amit", age: 21, course: "Computer Science" },
    { id: 2, name: "Priya", age: 22, course: "Information Technology" }
];

let abc = document.getElementById("abc");

// Creating elements to display student data
let s1 = document.createElement("p");
let s2 = document.createElement("p");
let s3 = document.createElement("p");
let xyz = document.createElement("button");

// Assigning text content to the elements
s1.textContent = "ID: " + student[0].id; // Displaying ID of the first student
s2.textContent = "Name: " + student[0].name; // Displaying name of the first student
s3.textContent = "Age: " + student[0].age + ", Course: " + student[0].course; // Displaying age and course

// Setting up the button
xyz.textContent = "Show More Details";

// Appending the elements to the DOM
abc.appendChild(s1);
abc.appendChild(s2);
abc.appendChild(s3);
abc.appendChild(xyz);

// Button functionality (optional, for example, an alert with details)
xyz.addEventListener("click", () => {
    alert("Student ID: " + student[0].id + "\nName: " + student[0].name + "\nAge: " + student[0].age + "\nCourse: " + student[0].course);
});