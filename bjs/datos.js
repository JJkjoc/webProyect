// mapeo de ingredientes del sandwich hacia las claves de CAPAS_SANDWICH
const MAPA_SANDWICH = {
  "Carne": "carne",
  "Queso": "queso",
  "Jamón": "jamon",
  "Pollo": "pollo",
  "Tomate": "tomate",
  "Lechuga": "lechuga",
  "Cebolla": "cebolla"
};

const CATEGORIAS = [
  {
    id: "pizzas",
    titulo: "🍕 Pizzas",
    precioBase: 8,
    grupo1: ["1. Cortes:", [["3 cortes", 0, 3], ["4 cortes", 0.5, 4], ["6 cortes", 1, 6], ["8 cortes", 1.5, 8]]],
    grupo2: ["2. Ingredientes (+$1.00 c/u):", ["Queso extra", "Pepperoni", "Champiñones", "Aceitunas", "Jamón"]],
    grupo3: ["3. Salsa:", [["Tomate", 0, "#d9402b"], ["Barbacoa", 0.5, "#7a3b1e"], ["Pesto", 0.5, "#6fa84a"]]],
    explicacion: "Elige los cortes, los ingredientes y la salsa. El precio se calcula solo."
  },
  {
    id: "sandwiches",
    titulo: "🍔 Sándwiches",
    precioBase: 4,
    grupo1: ["1. Cortes:", [["Entero", 0], ["2 cortes", 0.5], ["4 cortes", 1]]],
    grupo2: ["2. Ingredientes (+$1.00 c/u):", ["Carne", "Queso", "Jamón", "Pollo", "Tomate", "Lechuga", "Cebolla"]],
    grupo3: ["3. Salsa:", [["Mayonesa", 0], ["BBQ", 0.5], ["Picante", 0.5]]],
    explicacion: "Cada ingrediente se apila entre los panes."
  },
  {
    id: "pasteleria",
    titulo: "🍰 Pastelería",
    precioBase: 8,
    grupo1: ["1. Porciones:", [["3 porciones", 0, 3], ["4 porciones", 2, 4], ["6 porciones", 4, 6]]],
    grupo2: ["2. Decoraciones (+$1.00 c/u):", ["Fresas", "Cerezas", "Chispas", "Velas"]],
    grupo3: ["3. Bizcocho:", [["Vainilla", 0, "#f3d9a4", "#fff8ee"], ["Chocolate", 0, "#6b3f26", "#8a5a3c"], ["Fresa", 0, "#f4a7b9", "#f7b6cf"]]],
    explicacion: "Elige las porciones, el bizcocho y las decoraciones."
  }
];

// sugerencias: [categoria, nombre, indice grupo1, ingredientes, indice grupo3]
const SUGERENCIAS = [
  ["pizzas", "Pepperoni Delight", 3, ["Pepperoni", "Queso extra"], 0],
  ["pizzas", "Margarita", 1, ["Queso extra", "Aceitunas"], 0],
  ["pizzas", "Vegetariana", 2, ["Champiñones", "Aceitunas"], 0],
  ["sandwiches", "Cheeseburger", 0, ["Carne", "Queso", "Tomate", "Lechuga"], 0],
  ["sandwiches", "Club", 2, ["Jamón", "Queso", "Tomate", "Lechuga"], 0],
  ["sandwiches", "Pollo crujiente", 0, ["Pollo", "Lechuga", "Tomate"], 1],
  ["pasteleria", "Chocolate y berries", 1, ["Fresas", "Cerezas"], 1],
  ["pasteleria", "Pastel de fresa", 2, ["Fresas", "Chispas"], 2],
  ["pasteleria", "Cumpleaños", 1, ["Velas", "Chispas"], 0]
];