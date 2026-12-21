const textInput = document.querySelector(".post-input");
const charCounter = document.querySelector(".char-counter");
const previewBtn = document.querySelector(".preview-btn");
const outputArea = document.querySelector(".output");

textInput.addEventListener("keyup", () => {
    charCounter.textContent = `Text length: ${textInput.value.length}`;
});

previewBtn.addEventListener("click", () => {
    if (textInput.value.length <= 100) {
        outputArea.textContent = textInput.value;
    } else if (textInput.value.length > 100) {
        const formattedInput = textInput.value.slice(0, 100);
        outputArea.textContent = formattedInput + "...";
        const readMoreButton = document.createElement("button");
        readMoreButton.classList.add("read-more");
        readMoreButton.textContent = "Read more...";
        document.querySelector("main").append(readMoreButton);
        readMoreButton.addEventListener("click", () => {
            outputArea.textContent = textInput.value;
            readMoreButton.remove();
        });
    }
});
