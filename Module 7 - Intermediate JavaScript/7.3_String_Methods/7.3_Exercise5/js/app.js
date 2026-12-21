const titleInput = document.querySelector(".title-input");
const generateButton = document.querySelector(".generate-btn");
const output = document.querySelector(".output");
const baseURL = "https://myblog.com/posts/";

function generateURL(input) {
    const formattedTitle = input.trim().toLowerCase().replaceAll(" ", "-");
    console.log(formattedTitle);
    output.textContent = baseURL + formattedTitle;
}

generateButton.addEventListener("click", () => {
    generateURL(titleInput.value);
});
