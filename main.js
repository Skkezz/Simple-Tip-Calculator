const amountInput = document.getElementById("amount");
const tipInput = document.getElementById("tip");
const button = document.getElementById("btn");
const totalElement = document.getElementById("total");

button.addEventListener("click", function (e) {
  e.preventDefault();
  const amount = amountInput.value;
  const tip = tipInput.value;
  total = (1 + tip / 100) * amount;

  totalElement.innerText = "$" + total;
});
