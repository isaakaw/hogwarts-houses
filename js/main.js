function sortearCasa() {
  const casas = [
    "Grifinória 🦁",
    "Lufa-Lufa 🦡",
    "Corvinal 🦅",
    "Sonserina 🐍",
  ];

  let resultado = casas[Math.floor(Math.random() * casas.length)];

  document.getElementById("resultado").innerText =
    "O Chapéu Seletor escolheu: " + resultado;
}

function darkMode() {
  document.body.classList.toggle("dark");

  const buttonDark = document.getElementById("dark-mode-button");

  if (document.body.classList.contains("dark")) {
    buttonDark.innerText = "☀️";
  } else {
    buttonDark.innerText = "🌙";
  }
}

startParticles()