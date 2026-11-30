const userInput = document.querySelector(".name-input");
const formatButton = document.querySelector(".format-btn");
const outputParagraph = document.querySelector(".output");

function formatInput(value) {
    let trimmedValue = value.trim().toLowerCase();
    let firstLetter = trimmedValue.slice(0, 1).toUpperCase();
    let rest = trimmedValue.slice(1, trimmedValue.length);
    let result = firstLetter + rest;
    displayOutputInDOM(result);
}

formatButton.addEventListener("click", () => {
    formatInput(userInput.value);
});

function displayOutputInDOM(value) {
    outputParagraph.textContent = value;
}
