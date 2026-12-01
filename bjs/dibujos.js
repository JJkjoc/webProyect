// posiciones donde se acomodan los ingredientes en la pizza
const posicionesPizza = [];
const anillos = [
  [36, 5, 0],
  [70, 10, 0.31],
  [102, 15, 0.1]
];

for (let aIdx = 0; aIdx < anillos.length; aIdx++) {
  const radio = anillos[aIdx][0];
  const cantidad = anillos[aIdx][1];
  const desfase = anillos[aIdx][2];

  for (let k = 0; k < cantidad; k++) {
    const angulo = desfase + (k * Math.PI * 2) / cantidad;
    posicionesPizza.push({
      x: 150 + Math.cos(angulo) * radio,
      y: 150 + Math.sin(angulo) * radio,
      angulo: angulo
    });
  }
}

function dibujarIngredientePizza(nombre, x, y, angulo) {
  const grados = ((angulo * 180) / Math.PI + 90).toFixed(0);
  const rotacion = ` transform="rotate(${grados} ${x} ${y})"`;

  if (nombre === "Pepperoni") {
    return (
      `<circle cx="${x}" cy="${y}" r="12" fill="#a8221b"/>` +
      `<circle cx="${x}" cy="${y}" r="9.5" fill="#c43a2f"/>` +
      `<circle cx="${x - 3}" cy="${y - 3}" r="1.6" fill="#7e1510"/>` +
      `<circle cx="${x + 3}" cy="${y + 2}" r="1.6" fill="#7e1510"/>`
    );
  }

  if (nombre === "Champiñones") {
    return (
      `<g${rotacion}>` +
      `<path d="M${x - 11} ${y + 2} Q${x - 11} ${y - 10} ${x} ${y - 10} Q${x + 11} ${y - 10} ${x + 11} ${y + 2} Z" fill="#eadfc8"/>` +
      `<rect x="${x - 3}" y="${y + 2}" width="6" height="8" rx="2" fill="#d6c8aa"/>` +
      `</g>`
    );
  }

  if (nombre === "Aceitunas") {
    return (
      `<circle cx="${x}" cy="${y}" r="7" fill="#1f1f1f"/>` +
      `<circle cx="${x}" cy="${y}" r="3" fill="#f4cf68"/>`
    );
  }

  if (nombre === "Jamón") {
    return (
      `<rect x="${x - 10}" y="${y - 7}" width="20" height="14" rx="4" fill="#f2a6a6"${rotacion}/>` +
      `<rect x="${x - 6}" y="${y - 3}" width="12" height="3" rx="1.5" fill="#f9c9c9"${rotacion}/>`
    );
  }

  return `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="#fff4c4" opacity=".92"${rotacion}/>`;
}

function crearSvgPizza(salsa, ingredientes, idGradiente, cortes) {
  const numCortes = cortes || 8;
  let svg =
    `<defs><radialGradient id="${idGradiente}c" cx="50%" cy="45%" r="55%">` +
    `<stop offset="0" stop-color="#f1c86a"/><stop offset="1" stop-color="#c98a3e"/>` +
    `</radialGradient></defs>`;

  svg += `<circle cx="150" cy="156" r="146" fill="#000" opacity=".2"/>`;
  svg += `<circle cx="150" cy="150" r="146" fill="url(#${idGradiente}c)" stroke="#a96d2c" stroke-width="3"/>`;

  for (let k = 0; k < 30; k++) {
    const ang = (k * Math.PI * 2) / 30;
    svg += `<circle cx="${150 + Math.cos(ang) * 138}" cy="${150 + Math.sin(ang) * 138}" r="6" fill="#f0c273" opacity=".6"/>`;
  }

  svg += `<circle cx="150" cy="150" r="127" fill="${salsa}"/>`;
  svg += `<circle cx="150" cy="150" r="120" fill="#f4cf68"/>`;

  for (let k = 0; k < 24; k++) {
    const ang = k * 2.4;
    const dist = 14 + ((k * 37) % 100);
    const tono = k % 2 === 0 ? "#fbe49a" : "#e3b44e";
    svg += `<circle cx="${150 + Math.cos(ang) * dist}" cy="${150 + Math.sin(ang) * dist}" r="${9 + ((k * 7) % 9)}" fill="${tono}" opacity=".5"/>`;
  }

  for (let k = 0; k < numCortes; k++) {
    const ang = (k * Math.PI * 2) / numCortes + 0.39;
    svg += `<line x1="150" y1="150" x2="${150 + Math.cos(ang) * 140}" y2="${150 + Math.sin(ang) * 140}" stroke="#a9742a" stroke-width="1.5" opacity=".35"/>`;
  }

  const salto = ingredientes.length === 1 ? 2 : ingredientes.length;
  ingredientes.forEach((nombreIng, idx) => {
    posicionesPizza.forEach((spot, i) => {
      if (i % salto === idx % salto) {
        const delay = ((i % 10) * 0.5);
        svg += `<g class="ly" style="--i:${delay}">${dibujarIngredientePizza(nombreIng, spot.x, spot.y, spot.angulo)}</g>`;
      }
    });
  });

  return svg;
}

function crearSvgPastel(pisos, colorBizcocho, colorRelleno, colorCobertura, decoraciones) {
  let svg = `<ellipse cx="150" cy="272" rx="135" ry="14" fill="#cfd8cb"/>`;

  for (let i = 0; i < pisos; i++) {
    const ancho = 200 - i * 55;
    const alto = 56;
    const y = 262 - (i + 1) * alto;
    const x = 150 - ancho / 2;

    svg += `<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" rx="6" fill="${colorBizcocho}"/>`;
    svg += `<rect x="${x}" y="${y + alto / 2 - 4}" width="${ancho}" height="8" fill="${colorRelleno}"/>`;
    svg += `<rect x="${x - 3}" y="${y - 5}" width="${ancho + 6}" height="16" rx="8" fill="${colorCobertura}"/>`;

    for (let d = 0; d < 5; d++) {
      const gx = x + 8 + (d * (ancho - 30)) / 4;
      const gAlto = 12 + ((d * 7) % 9);
      svg += `<rect x="${gx}" y="${y + 6}" width="10" height="${gAlto}" rx="5" fill="${colorCobertura}"/>`;
    }

    svg += `<rect x="${x}" y="${y}" width="14" height="${alto}" rx="6" fill="#fff" opacity=".14"/>`;
  }

  const anchoArriba = 200 - (pisos - 1) * 55;
  const yArriba = 262 - pisos * 56 - 5;

  if (decoraciones.includes("Chispas")) {
    const coloresChispas = ["#e63946", "#2a9d8f", "#f4d35e", "#3a86ff", "#ff70a6"];
    for (let j = 0; j < 14; j++) {
      const cx = 150 - anchoArriba / 2 + 8 + (j * (anchoArriba - 16)) / 13;
      const cy = yArriba + 3 + (j % 2) * 5;
      svg += `<rect x="${cx}" y="${cy}" width="6" height="3" rx="1.5" fill="${coloresChispas[j % 5]}"/>`;
    }
  }

  if (decoraciones.includes("Fresas")) {
    [-0.4, 0, 0.4].forEach(offset => {
      const cx = 150 + offset * anchoArriba;
      svg += `<path d="M${cx - 9} ${yArriba - 12} Q${cx} ${yArriba + 8} ${cx + 9} ${yArriba - 12} Z" fill="#d62839"/>`;
      svg += `<rect x="${cx - 4}" y="${yArriba - 15}" width="8" height="4" fill="#2f6b3a"/>`;
    });
  }

  if (decoraciones.includes("Cerezas")) {
    [-0.18, 0.18].forEach(offset => {
      const cx = 150 + offset * anchoArriba;
      svg += `<path d="M${cx} ${yArriba - 8} q4 -14 12 -16" stroke="#2f6b3a" stroke-width="2" fill="none"/>`;
      svg += `<circle cx="${cx}" cy="${yArriba - 4}" r="8" fill="#8b0a1a"/>`;
    });
  }

  if (decoraciones.includes("Velas")) {
    [-0.3, 0, 0.3].forEach(offset => {
      const cx = 150 + offset * anchoArriba;
      svg += `<rect x="${cx - 3}" y="${yArriba - 26}" width="6" height="24" fill="#5bc0eb"/>`;
      svg += `<ellipse cx="${cx}" cy="${yArriba - 32}" rx="4" ry="6" fill="#ffb703"/>`;
    });
  }

  return svg;
}

// capas del sandwich apiladas de abajo hacia arriba
const CAPAS_SANDWICH = {
  pan: [
    26,
    b => `<path d="M42 ${b - 26}H258Q262 ${b} 220 ${b}H80Q38 ${b} 42 ${b - 26}Z" fill="#d99a4b"/><rect x="52" y="${b - 21}" width="196" height="5" rx="2.5" fill="#f1c27a" opacity=".6"/>`
  ],
  tapa: [
    62,
    b => {
      const semillas = [
        [100, 48], [140, 56], [180, 50], [212, 34], [78, 30], [125, 28], [165, 32]
      ].map(s => `<ellipse cx="${s[0]}" cy="${b - s[1]}" rx="4" ry="2" fill="#fff3d0"/>`).join("");
      return `<path d="M38 ${b}Q38 ${b - 66} 150 ${b - 66}Q262 ${b - 66} 262 ${b}Z" fill="#dc9a45"/><ellipse cx="110" cy="${b - 44}" rx="46" ry="12" fill="#f4c887" opacity=".55"/>${semillas}`;
    }
  ],
  carne: [
    24,
    b => {
      const marcas = [70, 100, 130, 160, 190, 220]
        .map((x, k) => `<ellipse cx="${x}" cy="${b - 8 - (k % 2) * 8}" rx="7" ry="3" fill="#3a2013"/>`)
        .join("");
      return `<rect x="46" y="${b - 24}" width="208" height="24" rx="12" fill="#5a3320"/>${marcas}<rect x="60" y="${b - 21}" width="90" height="3" rx="1.5" fill="#8a5a3c" opacity=".7"/>`;
    }
  ],
  queso: [
    12,
    b => `<path d="M44 ${b - 10}H256V${b}H228L216 ${b + 10}L204 ${b}H44Z" fill="#f6c63c"/><rect x="60" y="${b - 8}" width="80" height="2" fill="#fff0a8" opacity=".8"/>`
  ],
  tomate: [
    12,
    b => `<rect x="52" y="${b - 12}" width="196" height="12" rx="6" fill="#d93a2b"/><rect x="72" y="${b - 9}" width="60" height="3" rx="1.5" fill="#f08a7a" opacity=".7"/>`
  ],
  lechuga: [
    18,
    b => `<path d="M44 ${b - 6}Q60 ${b - 26} 76 ${b - 8}T108 ${b - 8}T140 ${b - 8}T172 ${b - 8}T204 ${b - 8}T236 ${b - 8}L256 ${b - 4}L250 ${b}Q150 ${b + 4} 50 ${b}Z" fill="#6bbf4a" stroke="#8fd46a" stroke-width="2"/>`
  ],
  cebolla: [
    6,
    b => `<rect x="64" y="${b - 6}" width="172" height="6" rx="3" fill="#ead7f2" stroke="#b99ac9"/>`
  ],
  jamon: [
    10,
    b => `<path d="M46 ${b - 8}Q96 ${b - 18} 150 ${b - 8}T254 ${b - 8}V${b}H46Z" fill="#f2a0a0"/>`
  ],
  pollo: [
    26,
    b => {
      const puntos = [72, 104, 138, 172, 204, 230]
        .map((x, k) => `<circle cx="${x}" cy="${b - 8 - (k % 2) * 8}" r="5" fill="#b87a28"/>`)
        .join("");
      return `<rect x="48" y="${b - 26}" width="204" height="26" rx="13" fill="#d99a3a"/>${puntos}`;
    }
  ],
  pan2: [
    22,
    b => `<rect x="50" y="${b - 22}" width="200" height="22" rx="9" fill="#ead09a" stroke="#c99a55" stroke-width="4"/>`
  ]
};

function dibujarVapor(xs, y) {
  return xs
    .map((x, k) => `<path class="steam" style="--d:${k * 0.7}s" d="M${x} ${y}q-12 -18 0 -34t0 -34" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`)
    .join("");
}

function crearSvgSandwich(capas) {
  let yActual = 252;
  let svg = `<ellipse cx="150" cy="264" rx="125" ry="14" fill="#000" opacity=".25"/><ellipse cx="150" cy="258" rx="120" ry="12" fill="#f3f1ec"/>`;

  capas.forEach((nombreCapa, idx) => {
    const infoCapa = CAPAS_SANDWICH[nombreCapa];
    const baseY = yActual;
    yActual -= infoCapa[0];
    svg += `<g class="ly" style="--i:${idx}">${infoCapa[1](baseY)}</g>`;
  });

  return svg + dibujarVapor([110, 150, 190], yActual - 4);
}