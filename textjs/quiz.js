const MIN_ACIERTOS = 3;

const preguntas = [
  { texto: "Comando para listar todo en el directorio actual, incluidos ocultos, en lista larga?", regex: /^ls\s+-(la|al)$/ },
  { texto: "Comando para ir al directorio 'Documentos' desde aqui?", regex: /^cd\s+(\.\/)?Documentos\/?$/ },
  { texto: "Comando para crear el directorio proyecto_linux?", regex: /^mkdir\s+proyecto_linux$/ },
  { texto: "Comando para mostrar todo el contenido de notas.txt?", regex: /^cat\s+notas\.txt$/ },
  { texto: "Comando para ver la ruta absoluta del directorio actual?", regex: /^pwd$/ }
];

let enQuiz = false;
let qi = 0;
let aciertos = 0;
const entrada = document.getElementById("respuesta");

function mostrarPregunta() {
  cambiarTexto(preguntas[qi].texto);
  entrada.value = "";
  entrada.focus();
}

function iniciarQuiz() {
  enQuiz = true;
  qi = 0;
  aciertos = 0;
  entrada.hidden = false;
  mostrarPregunta();
}

function responderQuiz() {
  const respUsuario = entrada.value.trim();
  if (preguntas[qi].regex.test(respUsuario)) {
    aciertos++;
  }

  qi++;
  if (qi < preguntas.length) {
    mostrarPregunta();
    return;
  }

  enQuiz = false;
  entrada.hidden = true;

  if (aciertos >= MIN_ACIERTOS) {
    location.href = PAGINA_INDEX;
  } else {
    iniciarSecuencia(["Parece q no tienes ni idea", "Adios", secuenciaNoNo[2]]);
  }
}

entrada.addEventListener("keydown", function(e) {
  if (e.key === "Enter") {
    e.preventDefault();
    btnSiguiente.click();
  }
});