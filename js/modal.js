const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitulo = document.getElementById("modal-titulo");
const modalTexto = document.getElementById("modal-texto");

const fechar = document.querySelector(".fechar");

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    const casa = card.dataset.casa;
    const dados = casas[casa];
    modal.style.display = "flex";

    modalImg.src = dados.img;
    modalTitulo.innerText = dados.nome;
    modalTexto.innerText = dados.info;
  });
});

fechar.onclick = () => {
  modal.style.display = "none";
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
  }
};