
// function FalCal() {
//     const num1 = prompt("Enter first number:");
//     const num2 = prompt("Enter second number:");
//     const operation = prompt("Enter operation (+, -, *, /):");
// }

// function calculator(num1, num2, operation) { 
//     const a = Math.random();
//     if (a < 0.1) {

//         if (operation === "+") {
//             console.log(`${num1 - num2}`);
//         } else if (operation === "-") {
//             console.log(`${num1 / num2}`);
//         } else if (operation === "*") {
//             console.log(`${num1 + num2}`);
//         } else (operation === "/")
//         console.log(`${num1 ** num2}`);
//     }
//     else {
//         if (operation === "+") {
//             console.log(`${num1 + num2}`);
//         } else if (operation === "-") {
//             console.log(`${num1 - num2}`);
//         } else if (operation === "*") {
//             console.log(`${num1 * num2}`);
//         } else (operation === "/")
//         console.log(`${num1 / num2}`);
//     }
// }


// FalCal();
// calculator();

function FalCal() {
    const num1 = Number(prompt("Enter first number:"));
    const num2 = Number(prompt("Enter second number:"));
    const operation = prompt("Enter operation (+, -, *, /):");
    
    const result = calculator(num1, num2, operation);
    console.log(`Result: ${result}`);
}

function calculator(num1, num2, operation) { 
    const a = Math.random();
    let result;

    if (a < 0.1) {
        // wrong operations (10% of the time)
        if (operation === "+") {
            result = num1 - num2;
        } else if (operation === "-") {
            result = num1 / num2;
        } else if (operation === "*") {
            result = num1 + num2;
        } else if (operation === "/") {
            result = num1 ** num2;
        } else {
            result = "Invalid operation";
        }
    } else {
        // correct operations (90% of the time)
        if (operation === "+") {
            result = num1 + num2;
        } else if (operation === "-") {
            result = num1 - num2;
        } else if (operation === "*") {
            result = num1 * num2;
        } else if (operation === "/") {
            result = num1 / num2;
        } else {
            result = "Invalid operation";
        }
    }
    return result;
}

FalCal();

