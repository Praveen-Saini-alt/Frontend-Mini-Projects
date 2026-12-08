let colorPickerContainer = document.getElementById("colorPickerContainer");
let selectedColorHexCode = document.getElementById("selectedColorHexCode");

let button1 = document.getElementById("button1");
let button2 = document.getElementById("button2");
let button3 = document.getElementById("button3");
let button4 = document.getElementById("button4");

function changeColor(button) {
    let color = button.textContent;

    colorPickerContainer.style.backgroundColor = color;
    selectedColorHexCode.textContent = color;
}

button1.onclick = function() {
    changeColor(button1);
};

button2.onclick = function() {
    changeColor(button2);
};

button3.onclick = function() {
    changeColor(button3);
};

button4.onclick = function() {
    changeColor(button4);
};