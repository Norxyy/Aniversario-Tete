/* ------------------ QUIZ ------------------ */

  const perguntas = [
  { 
    pergunta: "Que jogo Stephany mais gosta?", 
    respostas: [
      "The sims.",
      "Roblox.",
      "Inzoi."
    ], 
    correta: 0 
  },
  { 
    pergunta: "Qual a comida favorita da Stephany?", 
    respostas: [
      "Pizza de frango.",
      "Sushi.",
      "Chocolate."
    ], 
    correta: 0 
  },
  { 
    pergunta: "O que Murilo Mais gosta na Stephany?", 
    respostas: [
      "jogar roblox.",
      "companhia, Lealdade, Reciprocidade.",
      "Zoar ela e ficar implicando."
    ], 
    correta: 1 
  },
  { 
    pergunta: "Qual estilo músical Stephany gosta?", 
    respostas: [
      "Rock/Funk/Pagode.",
      "Sertanejo/mpb.",
      "Samba/rap/trap."
    ], 
    correta: 0 
  },
  { 
    pergunta: "Qual foi a primeira banda de rock que Murilo e Stephany falaram sobre?", 
    respostas: [
      "Slipknot .",
      "Deftones.",
      "Korn."
    ], 
    correta: 2 
  },
  { 
    pergunta: "Qual parte do corpo Murilo mais admira na Stephany?", 
    respostas: [
      "O Cabelo.",
      "O Olhar.",
      "O Sorriso."
    ], 
    correta: 1 
  },
  { 
    pergunta: "Qual a roupa Stephany estava usando a primeira vez que jogaram juntos?", 
    respostas: [
      "Blusa do Cannibal Corpse, Calça Preta, Ushanka",
      "Blusa preta listrada com branco, Calça Preta, Cabelo preto e óculos.",
      "Roupa toda rosa com a Blusa de anime e Cabelo Branco."
    ], 
    correta: 0 
  },
  { 
    pergunta: "Qual jogo do Roblox Stephany mais gosta?", 
    respostas: [
      "Roube um brainrot.",
      "Grow a garden.",
      "Distrito da violência."
    ], 
    correta: 2 
  },
  { 
    pergunta: "Qual estação do ano a Stephany mais gosta?", 
    respostas: [
      "Verão.",
      "Inverno.",
      "Primavera."
    ], 
    correta: 1 
  },
  { 
    pergunta: "Qual hobby Murilo e Stephany mais gosta de fazer juntos?", 
    respostas: [
      "Pintura e desenho.",
      "Dançar.",
      "Jogar videogame."
    ], 
    correta: 2
  }
];


const quiz = document.querySelector('#quiz');
const template = document.querySelector('template');
const corretas = new Set();
const totalDePerguntas = perguntas.length;
const mostrarTotal = document.querySelector('#acertos span');

mostrarTotal.textContent = `${corretas.size} de ${totalDePerguntas}`;

for (const item of perguntas) {
  const quizItem = template.content.cloneNode(true);
  quizItem.querySelector('h3').textContent = item.pergunta;

  for (let i = 0; i < item.respostas.length; i++) {
    const dt = quizItem.querySelector('dl dt').cloneNode(true);
    dt.querySelector('span').textContent = item.respostas[i];

    const input = dt.querySelector('input');
    input.name = 'pergunta-' + perguntas.indexOf(item);
    input.value = i;

    input.addEventListener('change', (event) => {
      const correta = parseInt(event.target.value) === item.correta;

      corretas.delete(item);
      if (correta) corretas.add(item);

      mostrarTotal.textContent = `${corretas.size} de ${totalDePerguntas}`;
      checarFim();
    });

    quizItem.querySelector('dl').appendChild(dt);
  }

  quizItem.querySelector('dl dt').remove();
  quiz.appendChild(quizItem);
}

function checarFim() {
  const respondidas = document.querySelectorAll('input[type="radio"]:checked').length;
  if (respondidas === totalDePerguntas) mostrarPopup();
}

function mostrarPopup() {
  if (document.querySelector('.popup-final')) return;

  const popup = document.createElement('div');
  popup.className = 'popup-final';
  popup.innerHTML = `
    <div class="popup-caixa">
      <h2>✨ Parabéns! ✨</h2>
      <p>Você acertou <strong>${corretas.size}</strong> de <strong>${totalDePerguntas}</strong> perguntas! 💖</p>
      <button class="btn-popup" id="btn-final">Ver mensagem final ❤️</button>
    </div>`;

  document.body.appendChild(popup);

  document.getElementById('btn-final').onclick = () => {
    window.location.href = 'mensagem.html';
  };
}

/* ------------------ PLAYER ARRASTÁVEL ------------------ */

const player = document.getElementById("player");
let isDragging = false;
let offsetX, offsetY;

player.addEventListener("mousedown", (e) => {
  isDragging = true;
  offsetX = e.clientX - player.offsetLeft;
  offsetY = e.clientY - player.offsetTop;
});

document.addEventListener("mousemove", (e) => {
  if (isDragging) {
    player.style.left = (e.clientX - offsetX) + "px";
    player.style.top = (e.clientY - offsetY) + "px";
  }
});

document.addEventListener("mouseup", () => {
  isDragging = false;
});
