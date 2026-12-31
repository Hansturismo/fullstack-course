const pinGeneratorPIN = document.querySelector(".pin-generator__pin");
const pinGeneratorButton = document.querySelector(".pin-generator__btn");

function generatePIN(min, max) {
  let pin;
  pin = Math.floor(Math.random() * (max - min + 1)) + min;
  return pin;
}
pinGeneratorButton.addEventListener("click", () => {
  let newPin;
  newPin = generatePIN(1000, 9999);
  pinGeneratorPIN.textContent = newPin;
});

pinGeneratorPIN.textContent = generatePIN(1000, 9999);
