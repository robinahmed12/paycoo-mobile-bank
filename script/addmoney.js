document.getElementById("add-money-button").addEventListener("click", (e) => {
  e.preventDefault();
  const accountNumber = document.getElementById("account-number").value;

  const pin = document.getElementById("pin").value;

  const mainBalance = document.getElementById("main-balance").innerText;
  console.log(mainBalance);
  
  const convertMain = parseInt(mainBalance);
  console.log(convertMain);

  const amount = document.getElementById("amount").value;
  const convertAmount = parseInt(amount);
  console.log(convertAmount);

  let sum = convertMain + convertAmount;
  console.log(sum);

  document.getElementById("main-balance").innerText = sum;
});




