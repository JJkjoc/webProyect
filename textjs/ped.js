const PAGINA_PEDIDO = "belen.html"; // página donde se arma el pedido
const CLAVE = "pedidoEstado"; // misma clave que usa belen.html

// Mismas opciones que el menú de belen.html (los textos deben coincidir exactamente)
const MENU = {
  pizzas: {
    uno: "una pizza", varios: "pizzas", min: 1, max: 3,
    g1: ["3 cortes", "4 cortes", "6 cortes", "8 cortes"],
    g2: ["Queso extra", "Pepperoni", "Champiñones", "Aceitunas", "Jamón"],
    g3: ["Tomate", "Barbacoa", "Pesto"]
  },
  sandwiches: {
    uno: "un sándwich", varios: "sándwiches", min: 2, max: 4,
    g1: ["Entero", "2 cortes", "4 cortes"],
    g2: ["Carne", "Queso", "Jamón", "Pollo", "Tomate", "Lechuga", "Cebolla"],
    g3: ["Mayonesa", "BBQ", "Picante"]
  },
  pasteleria: {
    uno: "un pastel", varios: "pasteles", min: 1, max: 2,
    g1: ["3 porciones", "4 porciones", "6 porciones"],
    g2: ["Fresas", "Cerezas", "Chispas", "Velas"],
    g3: ["Vainilla", "Chocolate", "Fresa"]
  }
};

let requisito = null; // el pedido que "quiere" el personaje

// --- almacenamiento (localStorage + #hash de respaldo para abrir archivos locales) ---
function guardarEstado(e) {
  try { localStorage.setItem(CLAVE, JSON.stringify(e)); } catch (_) {}
}

function leerEstado() {
  try { if (location.hash.length > 1) return JSON.parse(decodeURIComponent(location.hash.slice(1))); } catch (_) {}
  try { return JSON.parse(localStorage.getItem(CLAVE) || "null"); } catch (_) { return null; }
}

// --- utilidades ---
const azar = arr => arr[Math.floor(Math.random() * arr.length)];
const mezclar = arr => arr.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const unir = arr => arr.length < 2 ? arr.join("") : arr.slice(0, -1).join(", ") + " y " + arr[arr.length - 1];
const mismos = (a, b) => a.length === b.length && a.every(x => b.includes(x));

// --- generar requisitos al azar ---
function crearRequisito() {
  const cat = azar(Object.keys(MENU)), m = MENU[cat];
  const n = m.min + Math.floor(Math.random() * (m.max - m.min + 1));
  const elegidos = mezclar(m.g2).slice(0, n);
  return {
    cat,
    cantidad: 1 + Math.floor(Math.random() * 2), // 1 o 2 unidades
    g1: azar(m.g1),
    g2: m.g2.filter(x => elegidos.includes(x)), // en el orden del menú
    g3: azar(m.g3)
  };
}

function lineasRequisito(r) {
  const m = MENU[r.cat];
  const nombre = r.cantidad === 1 ? m.uno : r.cantidad + " " + m.varios + ", todos iguales";
  return [
    "Necesito " + nombre,
    r.g1 === "Entero" ? "sin cortar" : "con " + r.g1,
    "con " + unir(r.g2),
    r.cat === "pasteleria" ? "y bizcocho de " + r.g3 : "y salsa " + r.g3
  ];
}

function resumenRequisito(r) {
  const m = MENU[r.cat];
  return (r.cantidad === 1 ? m.uno : r.cantidad + " " + m.varios) + " · " + r.g1 + " · " + r.g2.join(", ") + " · " + r.g3;
}

// Secuencia: intro + requisitos, y el último SIGUIENTE abre la página del pedido
function secuenciaPedido(intro) {
  return [].concat(intro, lineasRequisito(requisito), { ir: PAGINA_PEDIDO });
}

function crearSecuenciaPedido() {
  requisito = crearRequisito();
  return secuenciaPedido([
    "Bien gracias",
    "Necesito un seguro...",
    "Tomare esto de momento (C:\\Windows\\System32) como mi garantia"
  ]);
}

function irAPedido(url) {
  const estado = { req: { ...requisito, resumen: resumenRequisito(requisito) }, carrito: [], volvio: false };
  guardarEstado(estado);
  location.href = url + "#" + encodeURIComponent(JSON.stringify(estado));
}

function irAMusica(url) {
  // "t" identifica este intento para que Adrix_com.html no reutilice uno anterior
  const mision = { mision: "playlist", minimo: MIN_CANCIONES, retorno: PAGINA_TEXTO, t: Date.now() };
  try { localStorage.setItem(CLAVE_MISION, JSON.stringify(mision)); } catch (_) {}
  location.href = url + "#" + encodeURIComponent(JSON.stringify(mision));
}

// --- validación del carrito contra los requisitos ---
function revisarPedido(req, carrito) {
  const m = MENU[req.cat];
  const cumple = it => it.cat === req.cat && it.g1 === req.g1 && it.g3 === req.g3 && mismos(it.g2, req.g2);
  const buenos = carrito.filter(cumple).length;
  const msgs = ["Dejame revisar el pedido..."];

  if (buenos >= req.cantidad) {
    msgs.push("Es justo lo que quería!");
    return { ok: true, msgs };
  }

  const tipoG3 = req.cat === "pasteleria" ? "El bizcocho" : "La salsa";
  if (!carrito.length) {
    msgs.push("Tu carrito está vacío!");
  } else {
    const mismaCat = carrito.filter(it => it.cat === req.cat);
    if (!mismaCat.length) {
      msgs.push("Yo quería " + m.varios + " y pediste otra cosa");
    } else if (buenos > 0) {
      msgs.push("Solo " + buenos + " quedó bien y necesito " + req.cantidad);
    } else {
      const puntos = it => (it.g1 === req.g1) + (it.g3 === req.g3) + mismos(it.g2, req.g2);
      const mejor = mismaCat.reduce((a, b) => puntos(b) > puntos(a) ? b : a);
      if (mejor.g1 !== req.g1) msgs.push("Lo quería con " + req.g1 + ", no con " + mejor.g1);
      const faltan = req.g2.filter(x => !mejor.g2.includes(x));
      const sobran = mejor.g2.filter(x => !req.g2.includes(x));
      if (faltan.length) msgs.push("Le faltan: " + unir(faltan));
      if (sobran.length) msgs.push("Le sobran: " + unir(sobran));
      if (mejor.g3 !== req.g3) msgs.push(tipoG3 + " debía ser " + req.g3 + ", no " + mejor.g3);
      if (req.cantidad > 1) msgs.push("Y recuerda que necesito " + req.cantidad);
    }
  }
  msgs.push("Lo intentas otra vez?"); // decisión (SÍ / NO), se registra al cargar la página
  return { ok: false, msgs };
}