
let user = {
    username: "JitinChitkara",

    password: "password123"
};
localStorage.setItem("user", JSON.stringify(user));


let storedUser = JSON.parse(localStorage.getItem("user"));
function Signup() {
    let inputUsername = prompt("u");
    let inputPassword = prompt("P");
    if (inputUsername === storedUser.username && inputPassword === storedUser.password) {
        alert("Successful!");
    } else {
        alert("Unsuccessful");
    }
}
Signup();