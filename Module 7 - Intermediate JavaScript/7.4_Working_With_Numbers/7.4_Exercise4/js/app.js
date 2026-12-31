const userInputWeight = document.querySelector(".bmi-calculator__weight");
const userInputHeight = document.querySelector(".bmi-calculator__height");
const calculateBMIButton = document.querySelector(".bmi-calculator__btn");
const BMIScore = document.querySelector(".bmi-calculator__score");
const BMICategory = document.querySelector(".bmi-calculator__category");
function calculateBMI(weight, height) {
  return weight / height ** 2;
}

calculateBMIButton.addEventListener("click", () => {
  let BMI;
  BMI = calculateBMI(userInputWeight.value, userInputHeight.value / 100);
  BMIScore.textContent = BMI.toFixed(1);

  if (BMI <= 18.5) {
    BMICategory.textContent = "Underweight";
  } else if (BMI >= 18.5 && BMI < 25) {
    BMICategory.textContent = "Normal weight";
  } else if (BMI >= 25 && BMI < 30) {
    BMICategory.textContent = "Overweight";
  } else {
    BMICategory.textContent = "Obese";
  }
});
