const msg = "";
const vel = 50;
const p = document.getElementById("text");

let i = 0;
let actual = msg;
let timer = null;

const sonidoLetra = new Audio("../media/bep.mp3");
sonidoLetra.volume = 0.4;
sonidoLetra.loop = true;

// tiempo extra que sigue sonando el bep despues de terminar la frase (no hay audio aun xd)
const DURACION_EXTRA = 1980;
let timerSonido = null;

function escribir() {
  if (i < actual.length) {
    clearTimeout(timerSonido);
    if (sonidoLetra.paused) {
      sonidoLetra.play().catch(function() {});
    }
    p.textContent += actual.charAt(i);
    i++;
    timer = setTimeout(escribir, vel);
  } else {
    clearTimeout(timerSonido);
    timerSonido = setTimeout(function() {
      sonidoLetra.pause();
    }, DURACION_EXTRA);
  }
}

function cambiarTexto(nuevo) {
  clearTimeout(timer);
  p.textContent = "";
  actual = nuevo;
  i = 0;
  escribir();
}

document.querySelectorAll(".boton[data-texto]").forEach(btn => {
  btn.addEventListener("click", () => cambiarTexto(btn.dataset.texto));
});