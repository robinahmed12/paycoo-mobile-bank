document.getElementById("cash-out-button").addEventListener("click", (e) => {
  e.preventDefault();

  const cashOutAmount = document.getElementById("amount").value;
  console.log(cashOutAmount);

  const convertAmount = parseInt(cashOutAmount);
  console.log(convertAmount);

  const mainBalance = document.getElementById("main-balance").innerText;
  const convertMain = parseInt(mainBalance);
  console.log(convertMain);

  const cashOutBalance = convertMain - convertAmount;
  console.log(cashOutBalance);

  document.getElementById("main-balance").innerText = cashOutBalance;
});
