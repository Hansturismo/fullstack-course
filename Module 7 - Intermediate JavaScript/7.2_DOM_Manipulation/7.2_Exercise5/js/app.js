const openModalButton = document.querySelector(".open-modal__button");
const closeModalElement = document.querySelector(".fa-solid");
const modalElement = document.querySelector(".modal");

// Opens the modal by adding the class "moda--active" to the element
openModalButton.addEventListener("click", () => {
    modalElement.classList.add("modal--active");
});

// Closes it by removing the class we added.
closeModalElement.addEventListener("click", () => {
    modalElement.classList.remove("modal--active");
});
