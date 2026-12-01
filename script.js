
const result = document.getElementById("result");
const previous = document.getElementById("previous");

function appendValue(value) {
    if (result.value === "Error") {
        result.value = "0";
    }

    if (result.value === "0" && value !== ".") {
        result.value = value;
    } else {
        result.value += value;
    }
}

function clearDisplay() {
    result.value = "0";
    previous.innerText = "";
}

function deleteNumber() {
    result.value = result.value.slice(0, -1);

    if (result.value === "") {
        result.value = "0";
    }
}

function calculate() {
    try {
        let expression = result.value;

        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid");
        }

        previous.innerText = expression + " =";

        let answer = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid");
        }

        result.value = Number(answer.toPrecision(12)).toString();

    } catch {
        result.value = "Error";
    }
}

// Dark and Light Mode

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", function() {
    document.body.classList.toggle("dark");

    themeBtn.innerText =
        document.body.classList.contains("dark") ? "☾" : "☀";
});

// Keyboard Support

document.addEventListener("keydown", function(event) {

    if ("0123456789+-*/.%".includes(event.key)) {
        appendValue(event.key);
    }

    else if (event.key === "Enter") {
        calculate();
    }

    else if (event.key === "Backspace") {
        deleteNumber();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

});
