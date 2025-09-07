// ✅ API base URL (must be in quotes + https)
const BASE_URL = "https://api.currencyapi.com/v3/latest?apikey=cur_live_6KBLAmSVKR9jLfKzZqJFSNMOyHm8IWX9AVAkWJqT";

// ✅ Select DOM elements
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// ✅ Populate currency dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;

    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }

    select.append(newOption);
  }

  // update flag when dropdown changes
  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// ✅ Function to fetch and update exchange rate
const updateExchangeRate = async () => {
  let amount = document.querySelector(".amount input");
  let amtVal = amount.value;

  if (amtVal === "" || amtVal < 1) {
    amtVal = 1;
    amount.value = "1";
  }

  // API expects base_currency and currencies query params
  const URL = `${BASE_URL}&base_currency=${fromCurr.value}&currencies=${toCurr.value}`;

  try {
    let response = await fetch(URL);
    let data = await response.json();

    // CurrencyAPI v3 response structure: data -> { CUR: { value: number } }
    let rate = data.data[toCurr.value].value;

    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount.toFixed(2)} ${toCurr.value}`;
  } catch (error) {
    msg.innerText = "Error fetching exchange rate!";
    console.error(error);
  }
};

// ✅ Function to update flag image
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode]; // comes from codes.js
  let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newSrc;
};

// ✅ Button click event
btn.addEventListener("click", (evt) => {
  evt.preventDefault();
  updateExchangeRate();
});

// ✅ Load default exchange rate when page opens
window.addEventListener("load", () => {
  updateExchangeRate();
});
