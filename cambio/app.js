// Valores originales. Al actualizarlos, subí también el número de versión en sw.js.
const BASE = { fecha: "28/12/2026", cop: 3386.6, venta: 1705, compra: 1685 };
const KEY = "cambio-tasas";
const MONEDAS = ["COP", "USD", "ARS"];
const $ = id => document.getElementById(id);
const formato = n => n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
const numero = t => parseFloat(t.replace(/\./g, "").replace(",", ".")) || 0;

let guardado = null;
try { guardado = JSON.parse(localStorage.getItem(KEY)); } catch {}
let tasas = guardado || { cop: BASE.cop, ars: BASE.venta, editado: false };
let origen = "USD"; // último campo que escribió la persona

// Pone los puntos de miles mientras se escribe, sin mover el cursor de lugar.
function limpiar(input, e) {
  let v = input.value;
  let pos = input.selectionStart;
  // Algunos teclados solo traen punto: lo tomamos como coma decimal.
  if (e.data === "." && v[pos - 1] === ".") v = v.slice(0, pos - 1) + "," + v.slice(pos);
  const utiles = v.slice(0, pos).replace(/[^\d,]/g, "").length;
  const [entero, ...resto] = v.replace(/[^\d,]/g, "").split(",");
  let res = entero.replace(/^0+(?=\d)/, "").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  if (resto.length) res = (res || "0") + "," + resto.join("").slice(0, 2);
  input.value = res;
  let nueva = 0;
  for (let n = 0; nueva < res.length && n < utiles; nueva++) if (res[nueva] !== ".") n++;
  input.setSelectionRange(nueva, nueva);
}

function calcular() {
  const porUsd = { USD: 1, COP: tasas.cop, ARS: tasas.ars };
  const texto = $(origen).value;
  const usd = numero(texto) / porUsd[origen];
  for (const m of MONEDAS)
    if (m !== origen) $(m).value = texto && porUsd[m] > 0 && Number.isFinite(usd) ? formato(usd * porUsd[m]) : "";
}

function mostrarTasas(menos) {
  if (menos !== "rCOP") $("rCOP").value = formato(tasas.cop);
  if (menos !== "rARS") $("rARS").value = formato(tasas.ars);
  $("venta").textContent = "Blue venta " + formato(BASE.venta);
  $("compra").textContent = "Blue compra " + formato(BASE.compra);
  $("venta").setAttribute("aria-pressed", tasas.ars === BASE.venta);
  $("compra").setAttribute("aria-pressed", tasas.ars === BASE.compra);
  $("estado").textContent = tasas.editado
    ? "Usando valores elegidos por vos (quedan guardados en este celular)."
    : "Valores del " + BASE.fecha + ". No se actualizan solos.";
}

function cambiarTasas(cambio, menos) {
  tasas = { ...tasas, ...cambio, editado: true };
  try { localStorage.setItem(KEY, JSON.stringify(tasas)); } catch {}
  mostrarTasas(menos);
  calcular();
}

for (const m of MONEDAS)
  $(m).addEventListener("input", e => { limpiar(e.target, e); origen = m; calcular(); });

for (const [id, k] of [["rCOP", "cop"], ["rARS", "ars"]]) {
  $(id).addEventListener("input", e => {
    limpiar(e.target, e);
    const n = numero(e.target.value);
    if (n > 0) cambiarTasas({ [k]: n }, id);
  });
  $(id).addEventListener("blur", () => mostrarTasas());
}

$("venta").onclick = () => cambiarTasas({ ars: BASE.venta });
$("compra").onclick = () => cambiarTasas({ ars: BASE.compra });
$("borrar").onclick = () => { for (const m of MONEDAS) $(m).value = ""; };
$("restaurar").onclick = () => {
  try { localStorage.removeItem(KEY); } catch {}
  tasas = { cop: BASE.cop, ars: BASE.venta, editado: false };
  mostrarTasas();
  calcular();
};

mostrarTasas();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
