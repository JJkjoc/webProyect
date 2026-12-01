const msg = ""; // Editar mensaje inicial
const vel = 50; // velocidad de aparicion
const p = document.getElementById("text");
let i = 0;
let actual = msg;
let timer = null;

const sonidoLetra = new Audio("bep.mp3"); // tu archivo
sonidoLetra.volume = 0.4;
sonidoLetra.loop = true;

const DURACION_EXTRA = 1980; // ms que sigue sonando después de terminar el texto
let timerSonido = null;

function escribir() {
  if (i < actual.length) {
    clearTimeout(timerSonido); // cancela la parada pendiente
    if (sonidoLetra.paused) sonidoLetra.play().catch(() => {}); // solo arranca si está parado
    p.textContent += actual.charAt(i);
    i++;
    timer = setTimeout(escribir, vel);
  } else {
    clearTimeout(timerSonido);
    timerSonido = setTimeout(() => sonidoLetra.pause(), DURACION_EXTRA); // pausa sin reiniciar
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