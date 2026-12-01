const decisiones = [
  { secuencia: secuenciaPrincipal, indice: 3, si: secuenciaSi, no: secuenciaNo },
  { secuencia: secuenciaNo, indice: 3, si: secuenciaNoSi, no: secuenciaNoNo },
  { secuencia: secuenciaSi, indice: 0, si: () => crearSecuenciaPedido(), no: secuenciaSiNo }
];

let secuencia = secuenciaPrincipal;
let indice = 0;
let decisionActual = null;

const btnSiguiente = document.getElementById("siguiente");
const btnSi = document.getElementById("btnSi");
const btnNo = document.getElementById("btnNo");

function mostrarImagen(src) {
  document.getElementById("imagenFinal").src = src;
  document.getElementById("pantallaImagen").hidden = false;
}

function actualizarBotones() {
  decisionActual = decisiones.find(d => d.secuencia === secuencia && d.indice === indice) || null;
  const enDecision = decisionActual !== null;

  btnSiguiente.hidden = enDecision;
  btnSi.hidden = !enDecision;
  btnNo.hidden = !enDecision;

  // Se desactiva al llegar al final de la secuencia actual
  btnSiguiente.disabled = (indice >= secuencia.length - 1);
}

function iniciarSecuencia(nueva) {
  secuencia = nueva;
  indice = 0;
  if (secuencia.length > 0) cambiarTexto(secuencia[0]); // si está vacía, deja el texto actual
  actualizarBotones();
}

btnSiguiente.addEventListener("click", () => {
  if (enQuiz) { responderQuiz(); return; } // durante el minijuego, SIGUIENTE envía la respuesta
  if (indice < secuencia.length - 1) {
    indice++;
    const paso = secuencia[indice];
    if (typeof paso === "object") { // no es un texto
      if (paso.ir) irAPedido(paso.ir); // abre la página del pedido
      else if (paso.quiz) iniciarQuiz(); // arranca el minijuego
      else if (paso.musica) irAMusica(paso.musica); // abre son.html
      else if (paso.volver) location.href = paso.volver; // pasa a otra página (index.html)
      else mostrarImagen(paso.imagen); // es una imagen
      return;
    }
    cambiarTexto(paso);
  }
  actualizarBotones();
});

// "si"/"no" pueden ser una secuencia o una función que devuelve una secuencia
const destino = x => typeof x === "function" ? x() : x;

btnSi.addEventListener("click", () => {
  if (decisionActual) iniciarSecuencia(destino(decisionActual.si));
});

btnNo.addEventListener("click", () => {
  if (decisionActual) iniciarSecuencia(destino(decisionActual.no));
});

// ---------- ARRANQUE: ¿volvemos de armar el pedido? ----------
// ---------- ARRANQUE: ¿volvemos de crear la playlist? ----------
function leerMusicaHecha() {
  let hecha = null;
  try { if (location.hash.length > 1) hecha = JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (_) {}
  if (!hecha || !hecha.musicaHecha) {
    try { hecha = JSON.parse(localStorage.getItem(CLAVE_MISION_HECHA) || "null"); } catch (_) {}
  }
  return hecha && hecha.musicaHecha ? hecha : null;
}

function secuenciaGracias(h) {
  return [
    "Ya vi tu playlist",
    "\"" + h.nombre + "\" con " + h.canciones + " canciones",
    "Muchas gracias por la ayuda",
    "Bien, parece una playlist bien hecha", // último texto: al pulsar SIGUIENTE aquí se abre index.html
    { volver: PAGINA_INDEX }
  ];
}

const estadoGuardado = leerEstado();
const musicaHecha = leerMusicaHecha();

if (musicaHecha) {
  try { localStorage.removeItem(CLAVE_MISION_HECHA); } catch (_) {} // para no repetirlo si se recarga
  try { history.replaceState(null, "", location.pathname); } catch (_) {}
  iniciarSecuencia(secuenciaGracias(musicaHecha));
} else if (estadoGuardado && estadoGuardado.volvio && estadoGuardado.req) {
  requisito = estadoGuardado.req;
  estadoGuardado.volvio = false; // para no revalidar si se recarga la página
  guardarEstado(estadoGuardado);
  try { history.replaceState(null, "", location.pathname); } catch (_) {}

  const resultado = revisarPedido(requisito, estadoGuardado.carrito || []);
  if (!resultado.ok) {
    decisiones.push({
      secuencia: resultado.msgs, indice: resultado.msgs.length - 1,
      si: () => secuenciaPedido("Ok, te lo recuerdo"),
      no: secuenciaNoNo // "Okey", "Adios" y la imagen final
    });
  }
  iniciarSecuencia(resultado.msgs);
} else {
  escribir();
}