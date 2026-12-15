const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~:;?><,./-=";
const allCharacters = uppercase + lowercase + numbers + symbols;

function getRandomCharacter(charset) {
  const index = Math.floor(Math.random() * charset.length);
  return charset.charAt(index);
}

function shuffleArray(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildPassword(length) {
  const chars = [
    getRandomCharacter(uppercase),
    getRandomCharacter(lowercase),
    getRandomCharacter(numbers),
    getRandomCharacter(symbols),
  ];
  for (let i = chars.length; i < length; i++) {
    chars.push(getRandomCharacter(allCharacters));
  }
  return shuffleArray(chars).join("");
}

function initPasswordGenerator() {
  const passwordLengthInput = document.getElementById("length");
  const generateButton = document.getElementById("generate-password-btn");
  const passwordResult = document.getElementById("password-result");

  if (!passwordLengthInput || !generateButton || !passwordResult) {
    console.warn("[password] Initialization skipped: generator elements not found.");
    return;
  }
  console.log("[password] Generator initialized.");
  generateButton.addEventListener("click", () => {
    const length = Number.parseInt(passwordLengthInput.value, 10);
    if (isNaN(length) || length < 12 || length > 50) {
      console.warn("[password] Generation skipped: length must be between 12 and 50.");
      alert("Por favor, ingrese un número válido entre 12 y 50.");
      return;
    }

    const password = buildPassword(length);
    passwordResult.innerHTML = "";
    const label = document.createTextNode("Contraseña generada: ");
    const codeSpan = document.createElement("span");
    codeSpan.textContent = password;
    passwordResult.appendChild(label);
    passwordResult.appendChild(codeSpan);
    console.log(`[password] Password generated (length: ${length}).`);
  });
}

initPasswordGenerator();
