const $app = document.getElementById("app");
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const NOTES_PER_DISC = 3;
const TYPES = {
  trivia: { emoji: "🎓", name: "Trivia", list: TRIVIA, kids: TRIVIA_CHICOS },
  cantar: { emoji: "🎤", name: "Cantar", list: PALABRAS, kids: PALABRAS_CHICOS },
  tarareo: { emoji: "🎵", name: "Tararear", list: TARAREO, kids: TARAREO_CHICOS },
  pistas: { emoji: "🔍", name: "Pistas", list: PISTAS, kids: PISTAS_CHICOS }
};
const MAX_CHANGES = { adults: 1, kids: 3 };
const cfg = Object.assign({ teams: ["Equipo 1", "Equipo 2"], goal: 3, types: Object.keys(TYPES), kids: [] }, load("oro.cfg", {}));
const used = load("oro.used", {});
let game = load("oro.game", null);
let timerId = null, installEvent = null, wakeLock = null, audio = null;

// --- utilidades ---
function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v === true ? "" : v);
  }
  n.append(...kids.flat().filter(x => x !== false && x != null));
  return n;
}
const btn = (text, onclick, cls = "", extra = {}) => el("button", { type: "button", class: cls, onclick, ...extra }, text);
function screen(...kids) {
  clearInterval(timerId);
  $app.replaceChildren(...kids.flat(Infinity).filter(Boolean));
  window.scrollTo(0, 0);
}
// Evita que un doble toque saltee una pantalla.
function guard(b) { b.disabled = true; setTimeout(() => b.disabled = false, 500); return b; }
function random(n) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
const persist = () => { save("oro.cfg", cfg); save("oro.game", game); };
// Sortea un elemento que todavía no salió.
function draw(type, kids) {
  const size = TYPES[type][kids ? "kids" : "list"].length;
  const key = kids ? type + "_chicos" : type;
  let seen = used[key] || [];
  if (seen.length >= size) seen = [];
  const free = [...Array(size).keys()].filter(i => !seen.includes(i));
  const i = free[random(free.length)];
  used[key] = [...seen, i]; save("oro.used", used);
  return i;
}
async function awake() { try { wakeLock = await navigator.wakeLock?.request("screen"); } catch {} }
function beep() {
  navigator.vibrate?.([300, 100, 300]);
  if (!audio) return;
  const o = audio.createOscillator(), g = audio.createGain();
  o.frequency.value = 660; g.gain.value = .2; o.connect(g).connect(audio.destination);
  o.start(); o.stop(audio.currentTime + .7);
}
function timer(seconds) {
  const clock = el("p", { class: "clock", role: "timer" }, `${seconds} s`);
  const start = btn(`⏱ Arrancar ${seconds} segundos`, () => {
    try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch {}
    awake(); start.disabled = true;
    const end = Date.now() + seconds * 1000;
    clearInterval(timerId);
    timerId = setInterval(() => {
      const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      clock.textContent = left ? `${left} s` : "⏰ ¡Tiempo!";
      if (!left) { clearInterval(timerId); beep(); }
    }, 200);
  });
  return [clock, start];
}
// Contenido oculto hasta que se toca el botón.
function secret(label, ...content) {
  const box = el("div", { class: "card secret", hidden: true }, ...content);
  const b = btn(label, () => { box.hidden = !box.hidden; b.textContent = box.hidden ? label : "Ocultar"; });
  return [b, box];
}
const score = () => el("div", { class: "card scores" }, game.teams.map((t, i) =>
  el("div", { class: "row" + (i === game.turn ? " now" : "") },
    el("span", { class: "grow" }, (t.kids ? "👦 " : "") + t.name),
    el("span", { "aria-label": `${t.discs} discos` }, "📀".repeat(t.discs) + "⚪".repeat(game.goal - t.discs)),
    el("span", { class: "notes", "aria-label": `${t.notes} notas` }, "♪".repeat(t.notes) + "·".repeat(NOTES_PER_DISC - t.notes)))));

// --- inicio y ayuda ---
function home() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  screen(
    el("div", { class: "center" }, el("img", { src: "icon-512.png", alt: "", class: "logo" }), el("h1", {}, "Oído de Oro"),
      el("p", { class: "soft" }, "El juego musical por equipos. Un solo celular. Sin internet.")),
    game && !game.over && btn("Seguir la partida", play, "primary"),
    btn(game && !game.over ? "Partida nueva" : "Jugar", setup, game && !game.over ? "" : "primary"),
    btn("Cómo se juega", help),
    !standalone && btn("Instalar en el celular", install));
}
function help() {
  screen(el("h2", {}, "Cómo se juega"),
    el("ol", { class: "card" },
      el("li", {}, "Armen de 2 a 6 equipos. Con un solo celular alcanza."),
      el("li", {}, "En cada turno el celu sortea un desafío para un equipo."),
      el("li", {}, "Si lo cumplen, ganan una nota ♪. Con 3 notas, un disco de oro 📀."),
      el("li", {}, "Si fallan, otro equipo puede robar la nota."),
      el("li", {}, "Gana el primer equipo que junta todos los discos de la partida.")),
    el("p", { class: "card" }, el("b", {}, "👦 Con chicos (9 a 12): "), "elijan este nivel en los equipos donde jueguen chicos. Salen desafíos más fáciles, la trivia tiene 3 opciones, hay 45 segundos para cantar y se puede cambiar hasta 3 veces."),
    el("div", { class: "card" },
      el("p", {}, el("b", {}, "🎓 Trivia: "), "alguien de otro equipo lee la pregunta."),
      el("p", {}, el("b", {}, "🎤 Cantar: "), "en 30 segundos (45 con chicos), canten un pedacito de una canción que tenga la palabra."),
      el("p", {}, el("b", {}, "🎵 Tararear: "), "uno tararea sin letra ni gestos y su equipo adivina. Vale el nombre de la canción."),
      el("p", {}, el("b", {}, "🔍 Pistas: "), "alguien de otro equipo lee hasta 3 pistas, de la más difícil a la más fácil.")),
    el("p", { class: "soft" }, "Ante la duda, deciden los equipos rivales."),
    btn("Volver", home, "primary"));
}
async function install() {
  if (installEvent) { installEvent.prompt(); await installEvent.userChoice; installEvent = null; return home(); }
  screen(el("h2", {}, "Instalar en el celular"),
    el("div", { class: "card" }, el("p", {}, el("b", {}, "iPhone (Safari)")),
      el("ol", {}, el("li", {}, "Tocá el botón Compartir (cuadrado con flecha)."), el("li", {}, "Elegí “Agregar a inicio”."), el("li", {}, "Tocá “Agregar”."))),
    el("div", { class: "card" }, el("p", {}, el("b", {}, "Android (Chrome)")),
      el("ol", {}, el("li", {}, "Tocá el menú ⋮ arriba a la derecha."), el("li", {}, "Elegí “Instalar app” o “Agregar a pantalla principal”."))),
    el("p", { class: "soft" }, "Después abrí el juego una vez desde el ícono, con internet. Desde ahí funciona sin conexión."),
    el("div", { class: "spacer" }), btn("Volver", home, "primary"));
}

// --- configuración ---
function setup() {
  const redo = () => { persist(); const y = window.scrollY; setup(); window.scrollTo(0, y); };
  const goals = { 1: "Corta (1 disco)", 2: "Media (2 discos)", 3: "Larga (3 discos)" };
  screen(el("h2", {}, "Equipos"),
    cfg.teams.map((name, i) => el("div", { class: "card team" }, el("div", { class: "row" },
      el("input", { class: "grow", value: name, maxlength: 18, "aria-label": `Nombre del equipo ${i + 1}`, oninput: e => { cfg.teams[i] = e.target.value; persist(); } }),
      cfg.teams.length > 2 && btn("✕", () => { cfg.teams.splice(i, 1); cfg.kids.splice(i, 1); redo(); }, "small", { "aria-label": "Quitar equipo" })),
      el("div", { class: "grid" }, [[false, "🧑 Adultos"], [true, "👦 Con chicos"]].map(([kids, label]) =>
        btn(label, () => { cfg.kids[i] = kids; redo(); }, "chip", { "aria-pressed": String(!!cfg.kids[i] === kids) }))))),
    cfg.teams.length < 6 && btn("+ Agregar equipo", () => { cfg.teams.push(`Equipo ${cfg.teams.length + 1}`); redo(); }),
    el("h2", {}, "Desafíos"),
    el("div", { class: "grid" }, Object.entries(TYPES).map(([id, t]) => btn(`${t.emoji} ${t.name}`, () => {
      cfg.types = cfg.types.includes(id) ? cfg.types.filter(x => x !== id) : [...cfg.types, id]; redo();
    }, "chip", { "aria-pressed": String(cfg.types.includes(id)) }))),
    btn(`Partida: ${goals[cfg.goal]}`, () => { cfg.goal = cfg.goal % 3 + 1; redo(); }),
    btn("Empezar", start, "primary", { disabled: !cfg.types.length }),
    btn("Volver", home, "link"));
}
function start() {
  const teams = cfg.teams.map((n, i) => ({ name: n.trim() || `Equipo ${i + 1}`, kids: !!cfg.kids[i], notes: 0, discs: 0 }));
  game = { teams, goal: cfg.goal, types: [...cfg.types], turn: random(teams.length), cur: null, over: false, winner: null, undo: null };
  persist(); play();
}

// --- partida ---
function play() {
  if (game.over) return winner();
  if (game.cur) return game.cur.stealing ? steal() : challenge();
  const team = game.teams[game.turn];
  screen(score(),
    el("div", { class: "center" }, el("p", { class: "soft" }, "Turno de"), el("p", { class: "name" }, team.name)),
    guard(btn("💿 Girar el disco", spin, "primary")),
    game.undo && btn("Deshacer el último resultado", () => { Object.assign(game, game.undo, { undo: null }); persist(); play(); }),
    btn("Salir al inicio", home, "link"));
}
function spin() {
  const type = game.types[random(game.types.length)];
  game.cur = { type, i: draw(type, game.teams[game.turn].kids), changes: 0, order: random(3), clues: 1, stealing: false };
  persist(); challenge();
}
function change() {
  const c = game.cur;
  c.i = draw(c.type, game.teams[game.turn].kids); c.changes = (c.changes || 0) + 1; c.order = random(3); c.clues = 1;
  persist(); challenge();
}

function challenge() {
  const { type, i } = game.cur, t = TYPES[type];
  const team = game.teams[game.turn], item = t[team.kids ? "kids" : "list"][i];
  const left = MAX_CHANGES[team.kids ? "kids" : "adults"] - (game.cur.changes || 0);
  const options = team.kids && type === "trivia" && [0, 1, 2].map(k => item[1 + (k + game.cur.order) % 3]);
  const reader = game.teams[(game.turn + 1) % game.teams.length];
  const pass = who => el("p", { class: "soft" }, who);
  let body;
  if (type === "trivia") body = [
    pass(`Lee alguien de ${reader.name}`),
    el("p", { class: "card question" }, item[0]),
    options && el("ol", { class: "card", type: "A" }, options.map(o => el("li", {}, o))),
    secret("Ver respuesta", el("p", { class: "answer" }, item[1]))];
  if (type === "cantar") body = [
    pass("Canten un pedacito de una canción que diga…"),
    el("p", { class: "word" }, item),
    timer(team.kids ? 45 : 30)];
  if (type === "tarareo") body = [
    pass(`Pasale el celu a quien tararea de ${team.name}. Que los demás no miren.`),
    secret("Ver mi canción", el("p", { class: "answer" }, item[0]), el("p", { class: "soft" }, item[1])),
    timer(45)];
  if (type === "pistas") {
    const list = el("ol", { class: "card" }, item.slice(2, 2 + game.cur.clues).map(c => el("li", {}, c)));
    const more = btn("Otra pista", () => {
      list.append(el("li", {}, item[2 + game.cur.clues++])); persist();
      more.disabled = game.cur.clues >= 3;
    }, "", { disabled: game.cur.clues >= 3 });
    body = [pass(`Lee alguien de ${reader.name}. Adivinen: ${item[1]}`), list, more,
      secret("Ver respuesta", el("p", { class: "answer" }, item[0]))];
  }
  screen(el("p", { class: "soft" }, team.name), el("h2", {}, `${t.emoji} ${t.name}`), body,
    left > 0 && btn(`${type === "tarareo" ? "No la conozco, cambiar" : "Cambiar"} (${left === 1 ? "queda 1" : "quedan " + left})`, change, "link"),
    el("div", { class: "spacer" }),
    el("div", { class: "grid" },
      guard(btn("✘ No salió", () => { game.cur.stealing = true; persist(); steal(); }, "danger")),
      guard(btn("✔ ¡Bien!", () => award(game.turn), "good"))),
    btn("Salir al inicio", home, "link"));
}
function steal() {
  screen(el("h2", {}, "¿Alguien robó la nota?"),
    el("p", { class: "soft" }, "Los otros equipos pueden intentarlo ahora."),
    game.teams.map((t, i) => i !== game.turn && guard(btn(`✔ ${t.name}`, () => award(i)))),
    el("div", { class: "spacer" }),
    guard(btn("Nadie", () => award(null), "primary")),
    btn("Volver al desafío", () => { game.cur.stealing = false; persist(); challenge(); }, "link"));
}
function award(i) {
  game.undo = JSON.parse(JSON.stringify({ teams: game.teams, turn: game.turn, cur: { ...game.cur, stealing: false }, over: false, winner: null }));
  let disc = false;
  if (i !== null) {
    const t = game.teams[i];
    if (++t.notes === NOTES_PER_DISC) { t.notes = 0; t.discs++; disc = true; }
    if (t.discs >= game.goal) { game.over = true; game.winner = i; }
  }
  game.turn = (game.turn + 1) % game.teams.length;
  game.cur = null;
  persist();
  if (disc && !game.over) return screen(el("div", { class: "center" }, el("p", { class: "big" }, "📀"),
    el("p", { class: "name" }, game.teams[i].name), el("p", {}, "¡ganó un disco de oro!")), guard(btn("Seguir", play, "primary")));
  play();
}
function winner() {
  screen(el("div", { class: "center" }, el("p", { class: "big" }, "🏆"), el("p", { class: "soft" }, "Ganó"),
      el("p", { class: "name" }, game.teams[game.winner].name)),
    score(),
    guard(btn("Revancha", start, "primary")),
    game.undo && btn("Deshacer el último resultado", () => { Object.assign(game, game.undo, { undo: null }); persist(); play(); }),
    btn("Volver al inicio", home, "link"));
}

addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvent = e; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js");
home();
