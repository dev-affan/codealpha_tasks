let display = document.getElementById("display");

function appendNumber(number) {
    display.value += number;
}

function appendOperator(op) {
    if (display.value === "") return;
    display.value += op;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

// 🔥 Keyboard Support
document.addEventListener("keydown", function (event) {
    if (!isNaN(event.key) || "+-*/.".includes(event.key)) {
        display.value += event.key;
    }
    if (event.key === "Enter") {
        calculate();
    }
    if (event.key === "Backspace") {
        deleteLast();
    }
    if (event.key === "Escape") {
        clearDisplay();
    }
});