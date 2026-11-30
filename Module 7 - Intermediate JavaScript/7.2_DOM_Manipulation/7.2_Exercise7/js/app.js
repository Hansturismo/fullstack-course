const toolbarBoldButton = document.querySelector(".toolbar__button--bold");
const toolbarItalicButton = document.querySelector(".toolbar__button--italic");
const toolbarUnderlineButton = document.querySelector(".toolbar__button--underline");
const toolbarLeftAlign = document.querySelector(".toolbar__button--align-left");
const toolbarCenterAlign = document.querySelector(".toolbar__button--align-center");
const toolbarRightAlign = document.querySelector(".toolbar__button--align-right");
const toolbarDecreaseFontSize = document.querySelector(".toolbar__button--decrease");
const toolbarIncreaseFontSize = document.querySelector(".toolbar__button--increase");
const textArea = document.querySelector(".toolbar__textarea");

// Text decoration buttons
toolbarBoldButton.addEventListener("click", () => {
    textArea.classList.toggle("toolbar__textarea--bold");
});
toolbarItalicButton.addEventListener("click", () => {
    textArea.classList.toggle("toolbar__textarea--italic");
});
toolbarUnderlineButton.addEventListener("click", () => {
    textArea.classList.toggle("toolbar__textarea--underline");
});

// Text alignment buttons
toolbarLeftAlign.addEventListener("click", () => {
    textArea.classList.add("toolbar__textarea--left");
    textArea.classList.remove("toolbar__textarea--center");
    textArea.classList.remove("toolbar__textarea--right");
});
toolbarCenterAlign.addEventListener("click", () => {
    textArea.classList.remove("toolbar__textarea--left");
    textArea.classList.add("toolbar__textarea--center");
    textArea.classList.remove("toolbar__textarea--right");
});
toolbarRightAlign.addEventListener("click", () => {
    textArea.classList.remove("toolbar__textarea--left");
    textArea.classList.remove("toolbar__textarea--center");
    textArea.classList.add("toolbar__textarea--right");
});

// Font size buttons
toolbarDecreaseFontSize.addEventListener("click", () => {
    changeFontSize(-0.25);
});
toolbarIncreaseFontSize.addEventListener("click", () => {
    changeFontSize(+0.25);
});

// Font size
let fontSize = 1;
function changeFontSize(value) {
    // Takes the value from the event listeners and checks whether
    // (fontSize + value) is less than 0.75 and more than 2.
    if (fontSize + value >= 0.75 && fontSize + value <= 2) {
        // Adds value to font size, which can be either +0.25 or -0.25
        fontSize += value;
        // Applies the current size to the textarea styling
        textArea.style.fontSize = `${fontSize}rem`;
        console.log(fontSize);
    }
}