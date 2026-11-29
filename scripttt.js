
const result = document.getElementById("result");
const history = document.getElementById("history");

let currentInput = "0";
let previousInput = null;
let operator = null;
let resetNext = false;

function updateDisplay() {
    result.textContent = currentInput;
}

function inputNumber(number) {
    if (resetNext) {
        currentInput = number;
        resetNext = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

function inputDecimal() {
    if (resetNext) {
        currentInput = "0";
        resetNext = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

function chooseOperator(nextOperator) {
    if (operator && !resetNext) {
        calculate();
    }

    previousInput = Number(currentInput);
    operator = nextOperator;
    history.textContent =
        previousInput + " " + operator;
    resetNext = true;
}

function calculate() {
    if (operator === null || previousInput === null) {
        return;
    }

    const first = previousInput;
    const second = Number(currentInput);
    let answer;

    if (operator === "+") {
        answer = first + second;
    } else if (operator === "-") {
        answer = first - second;
    } else if (operator === "*") {
        answer = first * second;
    } else if (operator === "/") {
        if (second === 0) {
            currentInput = "Xatolik";
            history.textContent = "Nolga bo‘lish mumkin emas";
            operator = null;
            previousInput = null;
            resetNext = true;
            updateDisplay();
            return;
        }

        answer = first / second;
    }

    history.textContent =
        first + " " + operator + " " + second + " =";

    currentInput = String(
        Number(answer.toPrecision(12))
    );

    operator = null;
    previousInput = null;
    resetNext = true;

    updateDisplay();
}

function clearAll() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    resetNext = false;
    history.textContent = "";
    updateDisplay();
}

function deleteNumber() {
    if (resetNext || currentInput === "Xatolik") {
        currentInput = "0";
        resetNext = false;
    } else {
        currentInput = currentInput.length > 1
            ? currentInput.slice(0, -1)
            : "0";
    }

    updateDisplay();
}

function percent() {
    if (currentInput === "Xatolik") return;

    currentInput = String(Number(currentInput) / 100);
    updateDisplay();
}

document.querySelectorAll(".buttons button").forEach(button => {
    button.addEventListener("click", () => {
        const value = button.dataset.value;
        const action = button.dataset.action;

        if (value !== undefined) {
            if (["+", "-", "*", "/"].includes(value)) {
                chooseOperator(value);
            } else {
                inputNumber(value);
            }
        }

        if (action === "decimal") inputDecimal();
        if (action === "calculate") calculate();
        if (action === "clear") clearAll();
        if (action === "delete") deleteNumber();
        if (action === "percent") percent();
    });
});

// Klaviatura orqali boshqarish
document.addEventListener("keydown", event => {
    if (/^[0-9]$/.test(event.key)) {
        inputNumber(event.key);
    }

    if (event.key === ".") inputDecimal();

    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    if (event.key === "Backspace") deleteNumber();

    if (event.key === "Escape") clearAll();
});

updateDisplay();

console.log("Calculator ishga tushdi!");
