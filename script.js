let display = document.getElementById("display");
let buttons = document.querySelectorAll("button");

let currentInput = "";

for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {

        let value = this.innerText;

        if (value === "C") {
            currentInput = "";
            display.value = "";
        } 
        else if (value === "=") {

            try {
                currentInput = calculate(currentInput);
                display.value = currentInput;
            } catch {
                display.value = "Error";
                currentInput = "";
            }

        } 
        else {
            currentInput += value;
            display.value = currentInput;
        }

    });
}

function calculate(expression) {

    let operators = ["+", "-", "*", "/"];
    let operatorFound = "";
    let num1 = 0;
    let num2 = 0;

    for (let i = 0; i < operators.length; i++) {
        if (expression.includes(operators[i])) {
            operatorFound = operators[i];
            let parts = expression.split(operatorFound);
            num1 = parseFloat(parts[0]);
            num2 = parseFloat(parts[1]);
            break;
        }
    }

    if (operatorFound === "+") {
        return num1 + num2;
    } 
    else if (operatorFound === "-") {
        return num1 - num2;
    } 
    else if (operatorFound === "*") {
        return num1 * num2;
    } 
    else if (operatorFound === "/") {
        if (num2 === 0) {
            return "Error";
        }
        return num1 / num2;
    }
}