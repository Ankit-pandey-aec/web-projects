const URL =
  "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

const selectElements = document.querySelectorAll(".selectElement");
const msgEle = document.querySelector(".msg");
const inpEle = document.querySelector("form input");
const btn = document.querySelector("button");
const reverseIcon = document.querySelector(".icon");

let i = 0;
for (let select of selectElements) {
  for (let country in countryList) {
    let options = document.createElement("option");
    options.innerText = country;
    options.value = country;
    if (i === 0 && country === "USD") {
      options.selected = true;
    }
    if (i === 1 && country === "INR") {
      options.selected = true;
    }
    select.append(options);
  }
  i++;
  select.addEventListener("change", (evt) => {
    const img = evt.target.parentElement.firstElementChild;
    const countryCode = countryList[evt.target.value];
    img.src = `https://flagsapi.com/${countryCode}/shiny/64.png`;
  });
}

inpEle.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    getRate();
  }
});

reverseIcon.addEventListener("click", () => {
  const temp = selectElements[0].value;
  selectElements[0].value = selectElements[1].value;
  selectElements[0].dispatchEvent(new Event("change"));
  selectElements[1].value = temp;
  selectElements[1].dispatchEvent(new Event("change"));
  getRate();
});

btn.addEventListener("click", getRate);
async function getRate() {
  const entAmt = inpEle.value;
  const fromCurr = selectElements[0].value.toLowerCase();
  const toCurr = selectElements[1].value.toLowerCase();
  const response = await fetch(`${URL}/${fromCurr}.json`);
  const result = await response.json();
  const exRate = result[fromCurr][toCurr];
  const finalAmt = entAmt * exRate;
  msgEle.innerText = `${entAmt} ${fromCurr.toUpperCase()} = ${finalAmt} ${toCurr.toUpperCase()}`;
}
getRate();
