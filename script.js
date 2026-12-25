const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");
let expression = "";
function calculate() {
    try {
        if (expression === "") return;
        if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }
        let result = Function('"use strict"; return (' + expression + ')')();
        if (!Number.isFinite(result)) {
            throw new Error("Invalid calculation");
        }
        expression = String(Number(result.toFixed(10)));
        display.value = expression;
    } catch {
        display.value = "Error";
        expression = "";
    }
}
function handleInput(value) {
    if (value === "AC") {
        expression = "";
        display.value = "";
    }
    else if (value === "DEL") {
        expression = expression.slice(0, -1);
        display.value = expression;
    }
    else if (value === "=") {
        calculate();
    }
    else {
        if (display.value === "Error") {
            expression = "";
            display.value = "";
        }
        expression += value;
        display.value = expression;
    }
}
// Button click events
buttons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.dataset.value);
    });
});
// Keyboard support
document.addEventListener("keydown", event => {
    const key = event.key;
    if (/^[0-9.+\-*/%]$/.test(key)) {
        handleInput(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        handleInput("DEL");
    }
    else if (key === "Escape") {
        handleInput("AC");
    }
});
