function number(val) {
    let display = document.getElementById("display");
    display.value += val;
}

function clearDisplay() {
    let display = document.getElementById("display");
    display.value = "";
}

function calculate() {
    let display = document.getElementById("display");
    try {
        display.value = eval(display.value);
    } catch (e) {
        display.value = "Error";
    }
}
