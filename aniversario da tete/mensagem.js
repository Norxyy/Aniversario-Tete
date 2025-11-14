let index = 0;
const track = document.querySelector(".carrossel-track");
const cards = document.querySelectorAll(".card");

// largura exata de cada card
const cardWidth = cards[0].offsetWidth;

// Função para atualizar posição
function atualizarCarrossel() {
  track.style.transform = `translateX(${-index * cardWidth}px)`;
}

// Botão direita
document.querySelector(".seta-dir").onclick = () => {
  index = (index + 1) % cards.length;
  atualizarCarrossel();
};

// Botão esquerda
document.querySelector(".seta-esq").onclick = () => {
  index = (index - 1 + cards.length) % cards.length;
  atualizarCarrossel();
};

// AUTO-SLIDE A CADA 25 SEGUNDOS
setInterval(() => {
  index = (index + 1) % cards.length;
  atualizarCarrossel();
}, 25000);
