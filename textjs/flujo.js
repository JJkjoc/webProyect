const decisiones = [
  { secuencia: secuenciaPrincipal, indice: 3, si: secuenciaSi, no: secuenciaNo },
  { secuencia: secuenciaNo, indice: 3, si: secuenciaNoSi, no: secuenciaNoNo },
  { secuencia: secuenciaSi, indice: 0, si: function() { return crearSecuenciaPedido(); }, no: secuenciaSiNo }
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
  btnSiguiente.disabled = (indice >= secuencia.length - 1);
}

function iniciarSecuencia(nueva) {
  secuencia = nueva;
  indice = 0;
  if (secuencia.length > 0) {
    cambiarTexto(secuencia[0]);
  }
  actualizarBotones();
}

btnSiguiente.addEventListener("click", function() {
  if (enQuiz) {
    responderQuiz();
    return;
  }

  if (indice < secuencia.length - 1) {
    indice++;
    const paso = secuencia[indice];

    if (typeof paso === "object") {
      if (paso.ir) irAPedido(paso.ir);
      else if (paso.quiz) iniciarQuiz();
      else if (paso.musica) irAMusica(paso.musica);
      else if (paso.volver) location.href = paso.volver;
      else mostrarImagen(paso.imagen);
      return;
    }

    cambiarTexto(paso);
  }
  actualizarBotones();
});

btnSi.addEventListener("click", function() {
  if (!decisionActual) return;
  const siguienteRama = typeof decisionActual.si === "function"
    ? decisionActual.si()
    : decisionActual.si;
  iniciarSecuencia(siguienteRama);
});

btnNo.addEventListener("click", function() {
  if (!decisionActual) return;
  const siguienteRama = typeof decisionActual.no === "function"
    ? decisionActual.no()
    : decisionActual.no;
  iniciarSecuencia(siguienteRama);
});

function leerMusicaHecha() {
  let hecha = leerHash();
  if (!hecha || !hecha.musicaHecha) {
    hecha = leerDato(CLAVE_MISION_HECHA);
  }
  return (hecha && hecha.musicaHecha) ? hecha : null;
}



function limpiarUrlHash() {
  try {
    history.replaceState(null, "", location.pathname);
  } catch (err) {}
}

// revisar al cargar si venimos de vuelta de musica o del pedido
const estadoGuardado = leerEstado();
const musicaHecha = leerMusicaHecha();

if (musicaHecha) {
  try { localStorage.removeItem(CLAVE_MISION_HECHA); } catch (err) {}
  limpiarUrlHash();
  iniciarSecuencia(secuenciaGracias(musicaHecha));
} else if (estadoGuardado && estadoGuardado.volvio && estadoGuardado.req) {
  requisito = estadoGuardado.req;
  estadoGuardado.volvio = false;
  guardarEstado(estadoGuardado);
  limpiarUrlHash();

  const resultado = revisarPedido(requisito, estadoGuardado.carrito || []);
  if (resultado.ok) {
    resultado.msgs.push({ volver: PAGINA_INDEX });
  } else {
    decisiones.push({
      secuencia: resultado.msgs,
      indice: resultado.msgs.length - 1,
      si: function() { return secuenciaPedido("Ok, te lo recuerdo"); },
      no: secuenciaNoNo
    });
  }
  iniciarSecuencia(resultado.msgs);
} else {
  escribir();
}