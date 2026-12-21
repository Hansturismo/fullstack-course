const submitButton = document.querySelector(".submit-btn");
const fileInput = document.querySelector(".file-input");
const output = document.querySelector(".output");

const validExtensions = [".pdf", ".jpeg", ".jpg", ".png"];

function displayFiletypeFromUploadedFile() {}

fileInput.addEventListener("change", () => {
    const fileName = fileInput.files[0].name;
    const extType = fileName.slice(fileName.lastIndexOf(".")).toLowerCase();
    console.log(`Selected file/s: ${fileName}`);
    console.log(`Extension type: ${extType}`);
});

submitButton.addEventListener("click", () => {
    const fileName = fileInput.files[0].name;
    const extType = fileName.slice(fileName.lastIndexOf(".")).toLowerCase();
    if (validExtensions.some((fileExt) => fileExt == extType)) {
        output.textContent = `Selected file: ${fileName}\n Extension type: ${extType}`;
    } else {
        output.textContent = `Non accepted filetype. \nFile: ${fileName}\n Type: ${extType}\n\nAccepted filetypes: ${validExtensions}`;
    }
});
