const homeButton = document.querySelector('[data-tab="home"]');
const aboutButton = document.querySelector('[data-tab="about"]');
const contactButton = document.querySelector('[data-tab="contact"]');
const homeContent = document.querySelector('[data-content="home"]');
const aboutContent = document.querySelector('[data-content="about"]');
const contactContent = document.querySelector('[data-content="contact"]');

// Once a button is pressed, we pass the value we assigned the button into the function,
// which then assigns the classNames based on the passed value.
function selectContent(activeElement) {
    if (activeElement == "home") {
        homeButton.className = "tabs__button tabs__button--active";
        homeContent.className = "tabs__content tabs__content--active";
        aboutButton.className = "tabs__button";
        aboutContent.className = "tabs__content";
        contactButton.className = "tabs__button";
        contactContent.className = "tabs__content";
        console.log(activeElement);
    }
    if (activeElement == "about") {
        homeButton.className = "tabs__button";
        homeContent.className = "tabs__content";
        aboutButton.className = "tabs__button tabs__button--active";
        aboutContent.className = "tabs__content tabs__content--active";
        contactButton.className = "tabs__button";
        contactContent.className = "tabs__content";
        console.log(activeElement);
    }
    if (activeElement == "contact") {
        homeButton.className = "tabs__button";
        homeContent.className = "tabs__content";
        aboutButton.className = "tabs__button";
        aboutContent.className = "tabs__content";
        contactButton.className = "tabs__button tabs__button--active";
        contactContent.className = "tabs__content tabs__content--active";
        console.log(activeElement);
    }
}

homeButton.addEventListener("click", () => {
    selectContent("home");
});
aboutButton.addEventListener("click", () => {
    selectContent("about");
});
contactButton.addEventListener("click", () => {
    selectContent("contact");
});
