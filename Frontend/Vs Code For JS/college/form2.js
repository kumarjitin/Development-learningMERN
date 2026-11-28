let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = null;

document.getElementById("registrationform").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let course = document.getElementById("course").value;

    if (phone.length !== 10 || isNaN(phone)) {
        alert("Phone number must be 10 digits");
        return;
    }

    let emailExists = students.some((student, index) => {
        return student.email === email && index !== editIndex;
    });

    if (emailExists) {
        alert("Email already exists");
        return;
    }

    let student = {
        name,
        email,
        phone,
        course
    };

    if (editIndex === null) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = null;
    }

    localStorage.setItem("students", JSON.stringify(students));
    document.getElementById("registrationform").reset();
});

function showStudents() {
    document.getElementById("studentTable").style.display = "table";

    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    students.forEach((student, index) => {
        table.innerHTML += `
            <tr>
                <td>${student.name}</td>
                <td>${student.email}</td>
                <td>${student.phone}</td>
                <td>${student.course}</td>
                <td>
                    <button onclick="editStudent(${index})">Edit</button>
                </td>
            </tr>
        `;
    });
}

function editStudent(index) {
    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("course").value = student.course;

    editIndex = index;
}
