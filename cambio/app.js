// Valores originales. Al actualizarlos, subí también el número de versión en sw.js.
const BASE = { fecha: "28/12/2026", cop: 3386.6, venta: 1705, compra: 1685 };
const KEY = "cambio-tasas";
const URL_BLUE = "https://dolarapi.com/v1/dolares/blue";
const URL_TRM = "https://www.datos.gov.co/resource/32sa-8pi3.json?$order=vigenciadesde%20DESC&$limit=1";
const MONEDAS = ["COP", "USD", "ARS"];
const $ = id => document.getElementById(id);
const formato = n => n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
const numero = t => parseFloat(t.replace(/\./g, "").replace(",", ".")) || 0;

let guardado = null;
try { guardado = JSON.parse(localStorage.getItem(KEY)); } catch {}
const originales = () => ({ cop: BASE.cop, ars: BASE.venta, venta: BASE.venta, compra: BASE.compra, fecha: BASE.fecha, editado: false });
let tasas = { ...originales(), ...guardado };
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
  $("venta").textContent = "Blue venta " + formato(tasas.venta);
  $("compra").textContent = "Blue compra " + formato(tasas.compra);
  $("venta").setAttribute("aria-pressed", tasas.ars === tasas.venta);
  $("compra").setAttribute("aria-pressed", tasas.ars === tasas.compra);
  $("estado").textContent = tasas.editado
    ? "Usando valores elegidos por vos (quedan guardados en este celular)."
    : "Valores del " + tasas.fecha + ". No se actualizan solos.";
}

function cambiarTasas(cambio, menos, editado = true) {
  tasas = { ...tasas, ...cambio, editado };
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

$("venta").onclick = () => cambiarTasas({ ars: tasas.venta });
$("compra").onclick = () => cambiarTasas({ ars: tasas.compra });
$("borrar").onclick = () => { for (const m of MONEDAS) $(m).value = ""; };
$("restaurar").onclick = () => {
  try { localStorage.removeItem(KEY); } catch {}
  tasas = originales();
  mostrarTasas();
  calcular();
};

async function pedir(url) {
  const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(10000) });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}

async function actualizar() {
  const boton = $("actualizar");
  boton.disabled = true;
  $("aviso").textContent = "Actualizando…";
  const [blue, trm] = await Promise.allSettled([pedir(URL_BLUE), pedir(URL_TRM)]);
  const nuevo = {};
  const fallos = [];
  const venta = Number(blue.value?.venta), compra = Number(blue.value?.compra);
  if (venta > 0 && compra > 0)
    Object.assign(nuevo, { venta, compra, ars: tasas.ars === tasas.compra ? compra : venta });
  else fallos.push("el dólar blue");
  const cop = Number(trm.value?.[0]?.valor);
  if (cop > 0) nuevo.cop = cop;
  else fallos.push("el peso colombiano");
  const ahora = new Date().toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short" });
  if (!fallos.length) {
    cambiarTasas({ ...nuevo, fecha: ahora }, undefined, false);
    $("aviso").textContent = "✅ Actualizado el " + ahora + ".";
  } else if (fallos.length === 1) {
    cambiarTasas(nuevo, undefined, true);
    $("aviso").textContent = "No se pudo actualizar " + fallos[0] + ". El otro sí se actualizó.";
  } else {
    $("aviso").textContent = "No se pudo actualizar. Revisá tu internet; siguen los valores anteriores.";
  }
  boton.disabled = false;
}
$("actualizar").onclick = actualizar;

mostrarTasas();
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
