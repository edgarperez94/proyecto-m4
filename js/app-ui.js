// ===== Datos (arrays / objetos) =====
const items = [];
const historial = [];

// ===== Funciones matemáticas =====
function sumar(a, b) { return a + b; }
function restar(a, b) { return a - b; }
function multiplicar(a, b) { return a * b; }
function dividir(a, b) { return b === 0 ? null : a / b; }

function guardarHistorial(tipo, a, b, resultado) {
  historial.push({
    tipo,
    a,
    b,
    resultado,
    fecha: new Date().toLocaleString(),
  });
}

// ===== Helpers DOM =====
function $(id) { return document.getElementById(id); }

function leerNumeros() {
  const aRaw = $("numA").value.trim();
  const bRaw = $("numB").value.trim();

  if (aRaw === "" || bRaw === "") {
    alert("Ingresa ambos números.");
    return null;
  }

  const a = Number(aRaw);
  const b = Number(bRaw);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    alert("Deben ser números válidos.");
    return null;
  }

  return { a, b };
}

function setResultado(valor) {
  $("resultadoCalc").textContent = `Resultado: ${valor}`;
}

function renderLista(idUl, arr, formatear) {
  const ul = $(idUl);
  ul.innerHTML = "";

  if (arr.length === 0) {
    const li = document.createElement("li");
    li.textContent = "(vacío)";
    ul.appendChild(li);
    return;
  }

  arr.forEach((el) => {
    const li = document.createElement("li");
    li.textContent = formatear(el);
    ul.appendChild(li);
  });
}

// ===== Calculadora (eventos) =====
$("btnSumar").addEventListener("click", () => {
  const data = leerNumeros();
  if (!data) return;

  const r = sumar(data.a, data.b);
  guardarHistorial("suma", data.a, data.b, r);
  setResultado(r);
});

$("btnRestar").addEventListener("click", () => {
  const data = leerNumeros();
  if (!data) return;

  const r = restar(data.a, data.b);
  guardarHistorial("resta", data.a, data.b, r);
  setResultado(r);
});

$("btnMulti").addEventListener("click", () => {
  const data = leerNumeros();
  if (!data) return;

  const r = multiplicar(data.a, data.b);
  guardarHistorial("multiplicación", data.a, data.b, r);
  setResultado(r);
});

$("btnDiv").addEventListener("click", () => {
  const data = leerNumeros();
  if (!data) return;

  const r = dividir(data.a, data.b);
  if (r === null) {
    alert("No se puede dividir por 0.");
    return;
  }

  guardarHistorial("división", data.a, data.b, r);
  setResultado(r);
});

// ===== Items =====
$("btnAgregarItem").addEventListener("click", () => {
  const nombre = $("itemNombre").value.trim();
  const precioRaw = $("itemPrecio").value.trim();

  if (nombre === "") {
    alert("El nombre no puede estar vacío.");
    return;
  }

  if (precioRaw === "") {
    alert("El precio no puede estar vacío.");
    return;
  }

  const precio = Number(precioRaw);
  if (Number.isNaN(precio) || precio < 0) {
    alert("El precio debe ser un número válido (>= 0).");
    return;
  }

  items.push({ nombre, precio });

  renderLista("listaItems", items, (it) => `${it.nombre} - $${it.precio}`);

  $("itemNombre").value = "";
  $("itemPrecio").value = "";
  $("itemNombre").focus();
});

$("btnFiltrar").addEventListener("click", () => {
  const maxRaw = $("filtroMax").value.trim();

  if (maxRaw === "") {
    alert("Ingresa un máximo para filtrar.");
    return;
  }

  const max = Number(maxRaw);
  if (Number.isNaN(max)) {
    alert("El máximo debe ser un número válido.");
    return;
  }

  const filtrados = items.filter((it) => it.precio <= max);
  renderLista("listaFiltrados", filtrados, (it) => `${it.nombre} - $${it.precio}`);
});

// ===== Historial =====
$("btnVerHistorial").addEventListener("click", () => {
  renderLista(
    "listaHistorial",
    historial,
    (h) => `[${h.fecha}] ${h.tipo}: ${h.a} y ${h.b} => ${h.resultado}`
  );
});

// ===== Render inicial =====
renderLista("listaItems", items, (it) => `${it.nombre} - $${it.precio}`);
renderLista("listaFiltrados", [], (it) => `${it.nombre} - $${it.precio}`);
renderLista("listaHistorial", historial, (h) => `[${h.fecha}] ${h.tipo}: ${h.a} y ${h.b} => ${h.resultado}`);
