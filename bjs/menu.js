(function() {
  let contadorPizza = 0;
  const buscarId = id => document.getElementById(id);

  let catActual = 0;
  let nombreSugerencia = "";
  let seleccion = { g1: 0, g2: [], g3: 0 };
  let carrito = [];

  const CLAVE_ESTADO = "pedidoEstado";
  const PAGINA_TEXTO = "text.html";
  const MOSTRAR_RECORDATORIO = true;

  function leerHashJson() {
    try {
      if (location.hash.length > 1) {
        return JSON.parse(decodeURIComponent(location.hash.slice(1)));
      }
    } catch (err) {}
    return null;
  }

  function leerLocalJson(clave) {
    try {
      const raw = localStorage.getItem(clave);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  function guardarEstadoPedido(datos) {
    try {
      localStorage.setItem(CLAVE_ESTADO, JSON.stringify(datos));
    } catch (err) {}
  }

  function limpiarHashUrl() {
    try {
      history.replaceState(null, "", location.pathname);
    } catch (err) {}
  }

  const datosHash = leerHashJson();
  const estado = datosHash || leerLocalJson(CLAVE_ESTADO) || {};

  // si viene con hash nuevo desde text.html, arranca limpio
  if (datosHash) {
    estado.carrito = [];
    estado.volvio = false;
    guardarEstadoPedido(estado);
    limpiarHashUrl();
  }

  carrito = estado.carrito || [];

  function actualizarCarrito() {
    let total = 0;
    for (let i = 0; i < carrito.length; i++) {
      total += carrito[i].precio;
    }

    buscarId("dm-cart").textContent = carrito.length > 0
      ? `Pedido: ${carrito.length} · $${total.toFixed(2)}`
      : "Carrito vacío";

    buscarId("dm-list").innerHTML = carrito.map(item => {
      const extras = item.g2.length > 0 ? `, ${item.g2.join(", ")}` : "";
      return `<li>${item.catNombre} — ${item.g1}${extras}, ${item.g3} ($${item.precio.toFixed(2)})</li>`;
    }).join("");

    estado.carrito = carrito;
    guardarEstadoPedido(estado);
  }

  function calcularPrecio(cat, sel) {
    const extraG1 = cat.grupo1[1][sel.g1][1];
    const extraG2 = sel.g2.length;
    const extraG3 = cat.grupo3[1][sel.g3][1];
    return cat.precioBase + extraG1 + extraG2 + extraG3;
  }

  function construirIlustracion(cat, sel) {
    const opG1 = cat.grupo1[1][sel.g1];
    const opG3 = cat.grupo3[1][sel.g3];

    if (cat.id === "pizzas") {
      contadorPizza++;
      return crearSvgPizza(opG3[2], sel.g2, `dmp${contadorPizza}`, opG1[2]) + dibujarVapor([110, 150, 190], 90);
    }

    if (cat.id === "sandwiches") {
      const capas = ["pan2"].concat(sel.g2.map(ing => MAPA_SANDWICH[ing]), ["pan2"]);
      return crearSvgSandwich(capas);
    }

    const porciones = opG1[2];
    let html = `<g class="rise">${crearSvgPastel(2, opG3[2], "#fff3d6", opG3[3], sel.g2)}</g>`;
    for (let i = 1; i < porciones; i++) {
      const x = 50 + (i * 200) / porciones;
      const yInicio = (x > 77 && x < 223) ? 152 : 208;
      html += `<line x1="${x}" y1="${yInicio}" x2="${x}" y2="262" stroke="#fff" stroke-width="2.5" stroke-dasharray="6 5" opacity=".85"/>`;
    }
    return html;
  }

  function crearBotonOpcion(grupo, idx, texto, activo, nombreExtra) {
    const claseActiva = activo ? " on" : "";
    const extra = nombreExtra || "";
    return `<button type="button" class="dm-opt${claseActiva}" data-g="${grupo}" data-i="${idx}" data-n="${extra}">${texto}</button>`;
  }

  function pintarOpciones() {
    const cat = CATEGORIAS[catActual];

    const htmlG1 = cat.grupo1[1].map((op, idx) => {
      const recargo = op[1] ? ` (+$${op[1].toFixed(2)})` : "";
      return crearBotonOpcion(1, idx, op[0] + recargo, seleccion.g1 === idx);
    }).join("");

    const htmlG2 = cat.grupo2[1].map(op => {
      const estaMarcado = seleccion.g2.includes(op);
      const etiqueta = (estaMarcado ? "✓ " : "+ ") + op;
      return crearBotonOpcion(2, 0, etiqueta, estaMarcado, op);
    }).join("");

    const htmlG3 = cat.grupo3[1].map((op, idx) => {
      const recargo = op[1] ? ` (+$${op[1].toFixed(2)})` : "";
      return crearBotonOpcion(3, idx, op[0] + recargo, seleccion.g3 === idx);
    }).join("");

    buscarId("dm-opts").innerHTML =
      `<div class="dm-og"><b>${cat.grupo1[0]}</b>${htmlG1}</div>` +
      `<div class="dm-og"><b>${cat.grupo2[0]}</b>${htmlG2}</div>` +
      `<div class="dm-og"><b>${cat.grupo3[0]}</b>${htmlG3}</div>`;

    buscarId("dm-sug").innerHTML = SUGERENCIAS
      .map((sug, idx) => {
        if (sug[0] !== cat.id) return "";
        const activa = sug[1] === nombreSugerencia ? " on" : "";
        return `<button type="button" class="dm-opt${activa}" data-s="${idx}">${sug[1]}</button>`;
      })
      .join("");
  }

  function pintarPlato() {
    const cat = CATEGORIAS[catActual];
    const total = calcularPrecio(cat, seleccion).toFixed(2);
    buscarId("dm-art").innerHTML = construirIlustracion(cat, seleccion);
    buscarId("dm-total").textContent = `$${total}`;
    buscarId("dm-cap").textContent = `${nombreSugerencia || cat.titulo} — $${total}`;
  }

  function reiniciarAnimacionFlip(elemento) {
    elemento.classList.remove("flip");
    // fuerza reflow con getBoundingClientRect para reiniciar la animación css
    elemento.getBoundingClientRect();
    elemento.classList.add("flip");
  }

  function refrescarVista(animarCambio) {
    const pestanas = Array.from(buscarId("dm-tabs").children);
    pestanas.forEach((btn, idx) => {
      btn.classList.toggle("on", idx === catActual);
    });

    buscarId("dm-ex").textContent = CATEGORIAS[catActual].explicacion;
    pintarOpciones();

    if (animarCambio) {
      reiniciarAnimacionFlip(buscarId("dm-book"));
    }
    pintarPlato();
  }

  function seleccionarCategoria(idx) {
    catActual = idx;
    nombreSugerencia = "";
    seleccion = { g1: 0, g2: [], g3: 0 };
    refrescarVista(true);
  }

  function aplicarSugerencia(idx) {
    const sug = SUGERENCIAS[idx];
    catActual = 0;
    CATEGORIAS.forEach((cat, k) => {
      if (cat.id === sug[0]) catActual = k;
    });
    nombreSugerencia = sug[1];
    seleccion = {
      g1: sug[2],
      g2: sug[3].slice(),
      g3: sug[4]
    };
    refrescarVista(true);
  }

  CATEGORIAS.forEach(cat => {
    buscarId("dm-tabs").insertAdjacentHTML(
      "beforeend",
      `<button type="button" class="dm-tab">${cat.titulo}</button>`
    );
  });

  buscarId("dm").addEventListener("click", evento => {
    const boton = evento.target.closest("button");
    if (!boton) return;

    if (boton.classList.contains("dm-tab")) {
      const idxPestana = Array.from(buscarId("dm-tabs").children).indexOf(boton);
      seleccionarCategoria(idxPestana);
      return;
    }

    if (boton.dataset.s !== undefined) {
      aplicarSugerencia(Number(boton.dataset.s));
      return;
    }

    if (boton.id === "dm-clear") {
      carrito = [];
      actualizarCarrito();
      return;
    }

    if (boton.id === "dm-send") {
      estado.carrito = carrito;
      estado.volvio = true;
      guardarEstadoPedido(estado);
      location.href = `${PAGINA_TEXTO}#${encodeURIComponent(JSON.stringify(estado))}`;
      return;
    }

    if (boton.id === "dm-add") {
      const cat = CATEGORIAS[catActual];
      carrito.push({
        cat: cat.id,
        catNombre: cat.titulo,
        nombre: nombreSugerencia,
        g1: cat.grupo1[1][seleccion.g1][0],
        g2: seleccion.g2.slice(),
        g3: cat.grupo3[1][seleccion.g3][0],
        precio: calcularPrecio(cat, seleccion)
      });
      actualizarCarrito();

      boton.textContent = "¡Agregado! ✓";
      setTimeout(() => {
        boton.textContent = "Agregar al pedido";
      }, 900);
      return;
    }

    if (!boton.dataset.g) return;

    const cat = CATEGORIAS[catActual];
    const grupo = boton.dataset.g;
    nombreSugerencia = "";

    if (grupo === "1") {
      seleccion.g1 = Number(boton.dataset.i);
    } else if (grupo === "3") {
      seleccion.g3 = Number(boton.dataset.i);
    } else {
      const itemNombre = boton.dataset.n;
      const yaEsta = seleccion.g2.includes(itemNombre);
      const listaTemp = yaEsta
        ? seleccion.g2.filter(x => x !== itemNombre)
        : seleccion.g2.concat(itemNombre);
      // mantiene el orden original del menú
      seleccion.g2 = cat.grupo2[1].filter(x => listaTemp.includes(x));
    }

    pintarOpciones();
    pintarPlato();
  });

  if (estado.req && MOSTRAR_RECORDATORIO) {
    buscarId("dm-req").hidden = false;
    buscarId("dm-req").innerHTML = `<b>Pedido:</b> ${estado.req.resumen}`;
  }

  if (!estado.req) {
    buscarId("dm-send").hidden = true;
  }

  actualizarCarrito();
  aplicarSugerencia(0);
})();