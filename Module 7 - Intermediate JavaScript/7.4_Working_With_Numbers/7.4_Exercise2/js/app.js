const billAmount = document.querySelector(".calculator__bill-amount");
const tipAmount = document.querySelector(".calculator__tip-result");
const totalAmount = document.querySelector(".calculator__total-result");
const tipButtons = document.querySelectorAll(".calculator__tip-btn");

function generateBill(min, max) {
    const sum = Math.floor(Math.random() * (max - min + 1)) + min;
    return sum;
}
const bill = generateBill(200, 500);
console.log(bill.toLocaleString("no-NO", { style: "currency", currency: "NOK" }));
billAmount.textContent = bill.toLocaleString("no-NO", { style: "currency", currency: "NOK" });
totalAmount.textContent = bill.toLocaleString("no-NO", { style: "currency", currency: "NOK" });

tipButtons.forEach((button) => {
    button.addEventListener("click", () => {
        let tipSelected = Number(button.dataset.tip);
        tipAmount.textContent = calculateTip(tipSelected).toLocaleString("no-NO", {
            style: "currency",
            currency: "NOK",
        });
        totalAmount.textContent = (bill + calculateTip(tipSelected)).toLocaleString("no-NO", {
            style: "currency",
            currency: "NOK",
        });
    });
});

function calculateTip(tipSelected) {
    let calculatedTip = (bill / 100) * tipSelected;
    return Math.round(calculatedTip);
}
