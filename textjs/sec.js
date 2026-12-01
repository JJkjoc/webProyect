const secuenciaPrincipal = [
  "Hola",
  "Hola",
  "Necesito tu ayuda..",
  "Me haces un favor ??"
];

const secuenciaSi = [
  "Me ayudarias a pedir algo de comer?"
];

// datos para la mision de musica
const PAGINA_MUSICA = "son.html";
const CLAVE_MISION = "mision_musica";
const MIN_CANCIONES = 3;
const CLAVE_MISION_HECHA = "mision_musica_hecha";
const PAGINA_TEXTO = location.pathname.split("/").pop() || "text.html";
const PAGINA_INDEX = "../index.html";

const secuenciaSiNo = [
  "hmmm",
  "Y a escoger una cancion?",
  "Crea una playlist con al menos " + MIN_CANCIONES + " canciones",
  "Avisame cuando termines",
  { musica: PAGINA_MUSICA }
];

const secuenciaNo = [
  "ok...",
  "hmmm",
  "Esta carpeta parece algo importante (C:\\Windows\\System32)",
  "Te importa si me la llevo?"
];

const secuenciaNoSi = [
  "veamos si sabes que tan importante es",
  { quiz: true }
];

const secuenciaNoNo = [
  "Okey",
  "Adios",
  { imagen: "https://i.dell.com/sites/csimages/App-Merchandizing_esupport_flatcontent_global_Images/all/bluescreen.png" }
];
function secuenciaGracias(h) {
  return [
    "Parece buena musica",
    "Adios",
    { volver: PAGINA_INDEX }
  ];
}