/* CARROSSEL DE FOTOS */
const fotos = document.querySelectorAll(".memory-box img");
let f = 0;

setInterval(() => {
    fotos[f].classList.remove("active");
    f = (f + 1) % fotos.length;
    fotos[f].classList.add("active");
}, 3500);

/* CARROSSEL DE OBSERVAÇÕES */
const obs = document.querySelectorAll(".obs-text");
let index = 0;

function showObs(i) {
    obs.forEach(o => o.classList.remove("active"));
    obs[i].classList.add("active");
}

function nextObs() {
    index = (index + 1) % obs.length;
    showObs(index);
}

function prevObs() {
    index = (index - 1 + obs.length) % obs.length;
    showObs(index);
}

setInterval(nextObs, 7500);

