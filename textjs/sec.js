const secuenciaPrincipal = [
  "Hola",
  "Hola",
  "Necesito tu ayuda..",
  "Me haces un favor ??" // decisión 1 (SÍ / NO)
];

// Rama SÍ de la decisión 1
const secuenciaSi = [
  "Me ayudarias a pedir algo de comer?" // decisión 3 (SÍ / NO)
];

// Ramas de la decisión 3
// (la rama SÍ de la decisión 3 se genera al azar con crearSecuenciaPedido(), en pedido.js)

// ---------- MISIÓN DE MÚSICA ----------
const PAGINA_MUSICA = "son.html"; // página donde se arma la playlist
const CLAVE_MISION = "mision_musica"; // misma clave que usa Adrix_com.html
const MIN_CANCIONES = 3; // canciones mínimas de la playlist
const CLAVE_MISION_HECHA = "mision_musica_hecha"; // la escribe son.html al terminar la playlist
const PAGINA_TEXTO = location.pathname.split("/").pop() || "text.html"; // esta misma página: a donde vuelve son.html
const PAGINA_INDEX = "index.html"; // a dónde te devuelve si apruebas o termina la playlist

const secuenciaSiNo = [
  "hmmm",
  "Y a escoger una cancion?",
  "Crea una playlist con al menos " + MIN_CANCIONES + " canciones",
  "Avisame cuando termines",
  { musica: PAGINA_MUSICA } // abre son.html; al terminar la playlist vuelve a esta página
];

// Rama NO de la decisión 1
const secuenciaNo = [
  "ok...",
  "hmmm",
  "Esta carpeta parece algo importante (C:\\Windows\\System32)",
  "Te importa si me la llevo?" // decisión 2 (SÍ / NO)
];

// Ramas de la decisión 2 
const secuenciaNoSi = ["veamos si sabes que tan importante es", { quiz: true }]; // luego arranca el minijuego
const secuenciaNoNo = [
  "Okey",
  "Adios",
  { imagen: "https://i.dell.com/sites/csimages/App-Merchandizing_esupport_flatcontent_global_Images/all/bluescreen.png" }
];