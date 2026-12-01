const PAGINA_PEDIDO = "../main/belen.html";
const PAGINA_RETORNO_PEDIDO = "../index.html";
const CLAVE_PEDIDO = "pedidoEstado";

// tiene que coincidir tal cual con las opciones de ped.html :V
const MENU = {
  pizzas: {
    uno: "una pizza",
    varios: "pizzas",
    min: 1,
    max: 3,
    g1: ["3 cortes", "4 cortes", "6 cortes", "8 cortes"],
    g2: ["Queso extra", "Pepperoni", "Champiñones", "Aceitunas", "Jamón"],
    g3: ["Tomate", "Barbacoa", "Pesto"]
  },
  sandwiches: {
    uno: "un sándwich",
    varios: "sándwiches",
    min: 2,
    max: 4,
    g1: ["Entero", "2 cortes", "4 cortes"],
    g2: ["Carne", "Queso", "Jamón", "Pollo", "Tomate", "Lechuga", "Cebolla"],
    g3: ["Mayonesa", "BBQ", "Picante"]
  },
  pasteleria: {
    uno: "un pastel",
    varios: "pasteles",
    min: 1,
    max: 2,
    g1: ["3 porciones", "4 porciones", "6 porciones"],
    g2: ["Fresas", "Cerezas", "Chispas", "Velas"],
    g3: ["Vainilla", "Chocolate", "Fresa"]
  }
};

let requisito = null;

// helpers para localStorage y hash (por si se abre en local sin servidor) 
//nota: NO PIDIO HOSTEAR pero por si acaso :v
function guardarDato(clave, valor) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch (err) {
    // ignorar si bloquea localStorage
  }
}

function leerDato(clave) {
  try {
    const raw = localStorage.getItem(clave);
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

function leerHash() {
  try {
    if (location.hash.length > 1) {
      return JSON.parse(decodeURIComponent(location.hash.slice(1)));
    }
  } catch (err) {}
  return null;
}

function guardarEstado(estado) {
  guardarDato(CLAVE_PEDIDO, estado);
}

function leerEstado() {
  const desdeHash = leerHash();
  if (desdeHash) return desdeHash;
  return leerDato(CLAVE_PEDIDO);
}

// funciones de apoyo para listas
function elegirAlAzar(lista) {
  const pos = Math.floor(Math.random() * lista.length);
  return lista[pos];
}

function revolverLista(lista) {
  const copia = lista.slice();
  for (let j = copia.length - 1; j > 0; j--) {
    const k = Math.floor(Math.random() * (j + 1));
    const temp = copia[j];
    copia[j] = copia[k];
    copia[k] = temp;
  }
  return copia;
}

function unirConY(elementos) {
  if (elementos.length === 0) return "";
  if (elementos.length === 1) return elementos[0];
  return elementos.slice(0, -1).join(", ") + " y " + elementos[elementos.length - 1];
}

function tienenMismosItems(a, b) {
  if (a.length !== b.length) return false;
  return a.every(item => b.includes(item));
}

function calcularSimilitud(item, req) {
  let puntos = 0;
  if (item.g1 === req.g1) puntos++;
  if (item.g3 === req.g3) puntos++;
  if (tienenMismosItems(item.g2, req.g2)) puntos++;
  return puntos;
}

// arma un pedido aleatorio
function crearRequisito() {
  const categorias = Object.keys(MENU);
  const cat = elegirAlAzar(categorias);
  const m = MENU[cat];

  const cantIngredientes = m.min + Math.floor(Math.random() * (m.max - m.min + 1));
  const elegidos = revolverLista(m.g2).slice(0, cantIngredientes);

  return {
    cat: cat,
    cantidad: 1 + Math.floor(Math.random() * 2),
    g1: elegirAlAzar(m.g1),
    g2: m.g2.filter(x => elegidos.includes(x)),
    g3: elegirAlAzar(m.g3)
  };
}

function lineasRequisito(r) {
  const m = MENU[r.cat];
  const nombre = r.cantidad === 1
    ? m.uno
    : r.cantidad + " " + m.varios + ", todos iguales";

  return [
    "Necesito " + nombre,
    r.g1 === "Entero" ? "sin cortar" : "con " + r.g1,
    "con " + unirConY(r.g2),
    r.cat === "pasteleria" ? "y bizcocho de " + r.g3 : "y salsa " + r.g3
  ];
}

function resumenRequisito(r) {
  const m = MENU[r.cat];
  const cantTxt = r.cantidad === 1 ? m.uno : r.cantidad + " " + m.varios;
  return cantTxt + " · " + r.g1 + " · " + r.g2.join(", ") + " · " + r.g3;
}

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
  const estado = {
    req: { ...requisito, resumen: resumenRequisito(requisito) },
    carrito: [],
    volvio: false,
    retorno: PAGINA_RETORNO_PEDIDO
  };
  guardarEstado(estado);
  location.href = url + "#" + encodeURIComponent(JSON.stringify(estado));
}

function irAMusica(url) {
  const mision = {
    mision: "playlist",
    minimo: MIN_CANCIONES,
    retorno: PAGINA_TEXTO,
    t: Date.now()
  };
  guardarDato(CLAVE_MISION, mision);
  location.href = url + "#" + encodeURIComponent(JSON.stringify(mision));
}

function revisarPedido(req, carrito) {
  const m = MENU[req.cat];
  const buenos = carrito.filter(it =>
    it.cat === req.cat &&
    it.g1 === req.g1 &&
    it.g3 === req.g3 &&
    tienenMismosItems(it.g2, req.g2)
  ).length;

  const msgs = ["Dejame revisar el pedido..."];

  if (buenos >= req.cantidad) {
    msgs.push("Es justo lo que quería!");
    msgs.push("Adios");
    return { ok: true, msgs: msgs };
  }

  const tipoG3 = req.cat === "pasteleria" ? "El bizcocho" : "La salsa";

  if (carrito.length === 0) {
    msgs.push("Tu carrito está vacío!");
  } else {
    const mismaCat = carrito.filter(it => it.cat === req.cat);
    if (mismaCat.length === 0) {
      msgs.push("Yo quería " + m.varios + " y pediste otra cosa");
    } else if (buenos > 0) {
      msgs.push("Solo " + buenos + " quedó bien y necesito " + req.cantidad);
    } else {
      // buscamos el item mas parecido para decirle que le fallo
      let mejor = mismaCat[0];
      for (let idx = 1; idx < mismaCat.length; idx++) {
        if (calcularSimilitud(mismaCat[idx], req) > calcularSimilitud(mejor, req)) {
          mejor = mismaCat[idx];
        }
      }

      if (mejor.g1 !== req.g1) {
        msgs.push("Lo quería con " + req.g1 + ", no con " + mejor.g1);
      }

      const faltan = req.g2.filter(x => !mejor.g2.includes(x));
      const sobran = mejor.g2.filter(x => !req.g2.includes(x));
      if (faltan.length > 0) msgs.push("Le faltan: " + unirConY(faltan));
      if (sobran.length > 0) msgs.push("Le sobran: " + unirConY(sobran));

      if (mejor.g3 !== req.g3) {
        msgs.push(tipoG3 + " debía ser " + req.g3 + ", no " + mejor.g3);
      }
      if (req.cantidad > 1) {
        msgs.push("Y recuerda que necesito " + req.cantidad);
      }
    }
  }

  msgs.push("Lo intentas otra vez?");
  return { ok: false, msgs: msgs };
}