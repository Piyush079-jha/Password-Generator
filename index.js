const slider = document.querySelector('#lengthSlider');
const lengthValue = document.querySelector('#lengthValue');
const uppercase = document.querySelector('#uppercase');
const lowercase = document.querySelector('#lowercase');
const numbers = document.querySelector('#numbers');
const symbols = document.querySelector('#symbols');
const copyBtn = document.querySelector('.copyBtn');
const display = document.querySelector('.display');
const strengthIndicator = document.querySelector('.indicator');
const generateBtn = document.querySelector('.generateButton');

const symbolChars = '~`!@#$%^&*()_-+={[}]|:;"<,>.?/';

slider.addEventListener('input', () => {
  lengthValue.innerText = slider.value;
});
lengthValue.innerText = slider.value;


function getRndInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
function getUppercase() {
  return String.fromCharCode(getRndInt(65, 90));
}
function getLowercase() {
  return String.fromCharCode(getRndInt(97, 122));
}
function getNumber() {
  return getRndInt(0, 9);
}
function getSymbol() {
  return symbolChars[getRndInt(0, symbolChars.length - 1)];
}

// Strength Checking
function updateStrength(password) {
  let strength = 0;
  if (/[A-Z]/.test(password)) strength++;
  if (/[a-z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  if (strength <= 1) strengthIndicator.style.background = "#ff1744";
  else if (strength === 2) strengthIndicator.style.background = "#ff9100";
  else if (strength === 3) strengthIndicator.style.background = "#c6ff00";
  else strengthIndicator.style.background = "#00e676";
}

// Generate Password
generateBtn.addEventListener('click', () => {
  let len = slider.value;
  let pool = [];

  if (uppercase.checked) pool.push(getUppercase);
  if (lowercase.checked) pool.push(getLowercase);
  if (numbers.checked) pool.push(getNumber);
  if (symbols.checked) pool.push(getSymbol);

  if (pool.length === 0) {
    display.value = "Select at least one option!";
    return;
  }

  let password = "";
  for (let i = 0; i < len; i++) {
    let randFunc = pool[getRndInt(0, pool.length - 1)];
    password += randFunc();
  }

  display.value = password;
  updateStrength(password);
});

// Copy 
copyBtn.addEventListener('click', async () => {
  if (!display.value) return;
  try {
    await navigator.clipboard.writeText(display.value);
    copyBtn.classList.add("active");
    setTimeout(() => copyBtn.classList.remove("active"), 1500);
  } catch {
    alert("Failed to copy!");
  }
});
