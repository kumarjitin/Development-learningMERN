console.log("Harry")

// let boxes = document.getElementsByClassName("box")
// console.log(boxes)

// boxes[2].style.backgroundColor = "red"
//its using numbering which gives problem when we make changes

// document.getElementById("redbox").style.backgroundColor = "red"
//therefore we are using element to keep changes on particular boxes 

// document.querySelector(".box").style.backgroundColor = "green";
//.querySelector gives first box which matches

console.log(document.querySelectorAll(".box"))
//.querySelectorAll gives collection. It will not work

//therefore using for loop
document.querySelectorAll(".box").
forEach(e =>{
    e.style.backgroundColor = "green";
}) 