let dollarMoney = document.getElementById("dollar");
let euroMoney = document.getElementById("euro");
let shekelMoney = document.getElementById("shekel");
let btnMoney = document.getElementById("result");

btnMoney.addEventListener("click", function () {
  let grvMoney = document.getElementById("grv").value;
  let dollar = 42;
  let euro = 45;
  let shekel = 13;

  dollarMoney.innerHTML = chistayaFunc1(grvMoney, dollar);
  euroMoney.innerHTML = chistayaFunc1(grvMoney, euro);
  shekelMoney.innerHTML = chistayaFunc1(grvMoney, shekel);
});
