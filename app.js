const $app = document.getElementById("app");
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

const cfg = Object.assign({ players: [], impostors: 1, cats: CATEGORIAS.map(c => c.id), hint: true, minutes: 0 }, load("imp.cfg", {}));
let used = load("imp.used", []);
let scores = load("imp.scores", {});
let game = load("imp.game", null);
let installEvent = null, timerId = null;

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
  $app.replaceChildren(...kids.flat().filter(Boolean));
  window.scrollTo(0, 0);
}
// Evita que un doble toque revele la palabra sin querer.
function guard(b) { b.disabled = true; setTimeout(() => b.disabled = false, 600); return b; }
function random(n) { const a = new Uint32Array(1); crypto.getRandomValues(a); return a[0] % n; }
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = random(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const maxImpostors = () => Math.max(1, Math.floor((cfg.players.length - 1) / 3));
const persist = () => { save("imp.cfg", cfg); save("imp.scores", scores); save("imp.game", game); };
const mascot = () => {
  const d = el("div");
  d.innerHTML = '<svg class="mascot" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#ffd23f"/><path d="M10 38Q50 26 90 38Q90 60 70 60Q58 60 50 50Q42 60 30 60Q10 60 10 38Z" fill="#261f45"/><ellipse cx="31" cy="45" rx="8" ry="6" fill="#fff"/><ellipse cx="69" cy="45" rx="8" ry="6" fill="#fff"/><circle cx="34" cy="45" r="3" fill="#17122b"/><circle cx="72" cy="45" r="3" fill="#17122b"/><path d="M36 73Q52 82 68 69" stroke="#261f45" stroke-width="5" fill="none" stroke-linecap="round"/></svg>';
  return d;
};

// --- inicio y ayuda ---
function home() {
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  screen(
    el("div", { class: "center" }, mascot(), el("h1", {}, "El Impostor"),
      el("p", { class: "soft" }, "Un solo celular. De 3 a 20 jugadores. Sin internet.")),
    game && btn("Seguir la partida", resume, "primary"),
    btn(game ? "Partida nueva" : "Jugar", () => { game = null; persist(); playersScreen(); }, game ? "" : "primary"),
    btn("Cómo se juega", help),
    !standalone && btn("Instalar en el celular", install),
    Object.keys(scores).length > 0 && btn("Puntajes", scoreScreen));
}
function help() {
  screen(el("h2", {}, "Cómo se juega"),
    el("ol", { class: "card" },
      el("li", {}, "Pasen el celular. Cada uno mira su pantalla en secreto."),
      el("li", {}, "Todos ven la misma palabra, menos el Impostor."),
      el("li", {}, "Por turnos, cada uno dice UNA pista sobre la palabra. No vale decir la palabra."),
      el("li", {}, "Si la pista es muy clara, ayudás al Impostor. Si es muy rara, van a sospechar de vos."),
      el("li", {}, "Después de la ronda, charlen y voten. El más votado queda afuera."),
      el("li", {}, "Si atrapan al Impostor, todavía puede ganar adivinando la palabra."),
      el("li", {}, "El Impostor gana si quedan tantos impostores como inocentes.")),
    el("p", { class: "card" }, "Puntos: si gana el grupo, 1 para cada inocente. Si gana el Impostor, 2 para cada impostor."),
    el("div", { class: "spacer" }), btn("Volver", home, "primary"));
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
function playersScreen(msg) {
  const input = el("input", { placeholder: "Nombre del jugador", maxlength: 16, autocomplete: "off", enterkeyhint: "done" });
  const add = e => {
    e.preventDefault();
    const name = input.value.trim();
    if (!name) return;
    if (cfg.players.length >= 20) return playersScreen("Máximo 20 jugadores.");
    if (cfg.players.some(p => p.toLowerCase() === name.toLowerCase())) return playersScreen("Ya hay alguien con ese nombre.");
    cfg.players.push(name); persist(); playersScreen();
    $app.querySelector("input").focus();
  };
  const missing = 3 - cfg.players.length;
  screen(el("h2", {}, `¿Quiénes juegan? (${cfg.players.length})`),
    el("form", { class: "row", onsubmit: add }, el("div", { class: "grow" }, input), el("button", { type: "submit", class: "primary small", "aria-label": "Agregar" }, "+")),
    msg && el("p", { class: "soft" }, msg),
    cfg.players.map((p, i) => el("div", { class: "card row" }, el("span", { class: "grow" }, p),
      btn("✕", () => { cfg.players.splice(i, 1); persist(); playersScreen(); }, "small", { "aria-label": "Quitar a " + p }))),
    el("div", { class: "spacer" }),
    btn(missing > 0 ? `Faltan ${missing}` : "Siguiente", settingsScreen, "primary", { disabled: missing > 0 }),
    btn("Volver", home, "link"));
}
function settingsScreen() {
  cfg.impostors = Math.min(cfg.impostors, maxImpostors());
  const redo = () => { persist(); const y = window.scrollY; settingsScreen(); window.scrollTo(0, y); };
  const times = [0, 2, 3, 5];
  screen(el("h2", {}, "Categorías"),
    el("div", { class: "grid" }, CATEGORIAS.map(c => btn(`${c.emoji} ${c.nombre}`, () => {
      cfg.cats = cfg.cats.includes(c.id) ? cfg.cats.filter(x => x !== c.id) : [...cfg.cats, c.id]; redo();
    }, "chip", { "aria-pressed": String(cfg.cats.includes(c.id)) }))),
    el("div", { class: "card row" }, el("span", { class: "grow" }, "Impostores: ", el("b", {}, String(cfg.impostors))),
      btn("−", () => { cfg.impostors--; redo(); }, "small", { disabled: cfg.impostors <= 1, "aria-label": "Menos impostores" }),
      btn("+", () => { cfg.impostors++; redo(); }, "small", { disabled: cfg.impostors >= maxImpostors(), "aria-label": "Más impostores" })),
    btn(cfg.hint ? "Ayuda al Impostor: SÍ (ve la categoría)" : "Ayuda al Impostor: NO", () => { cfg.hint = !cfg.hint; redo(); }),
    btn(cfg.minutes ? `Reloj para debatir: ${cfg.minutes} min` : "Reloj para debatir: sin límite", () => { cfg.minutes = times[(times.indexOf(cfg.minutes) + 1) % times.length]; redo(); }),
    el("div", { class: "spacer" }),
    btn("Repartir palabras", newRound, "primary", { disabled: !cfg.cats.length }),
    btn("Volver", () => playersScreen(), "link"));
}

// --- partida ---
function newRound() {
  const pool = CATEGORIAS.filter(c => cfg.cats.includes(c.id));
  const cat = pool[random(pool.length)];
  let free = cat.palabras.filter(w => !used.includes(w));
  if (!free.length) { used = used.filter(w => !cat.palabras.includes(w)); free = cat.palabras; }
  const word = free[random(free.length)];
  used.push(word); save("imp.used", used);
  const players = [...cfg.players];
  const impostors = shuffle([...players]).slice(0, Math.min(cfg.impostors, maxImpostors()));
  game = { word, cat: cat.nombre, hint: cfg.hint, minutes: cfg.minutes, players, impostors, alive: [...players], turn: 0, phase: "deal", starter: players[random(players.length)] };
  persist(); deal();
}
function resume() {
  ({ deal, clues, vote, caught, winner: end })[game.phase]();
}
function go(phase) { game.phase = phase; persist(); resume(); }

function deal() {
  const name = game.players[game.turn];
  screen(el("p", { class: "soft" }, `Jugador ${game.turn + 1} de ${game.players.length}`),
    el("div", { class: "center" }, el("p", {}, "Pasale el celular a"), el("p", { class: "name" }, name), el("p", { class: "soft" }, "Que nadie más mire.")),
    guard(btn(`Soy ${name}, ver mi palabra`, () => secret(name), "primary")),
    btn("Salir al inicio", home, "link"));
}
function secret(name) {
  const isImp = game.impostors.includes(name);
  screen(el("div", { class: "center card" },
    isImp ? [el("p", { class: "impostor" }, "SOS EL IMPOSTOR"), el("p", {}, "Disimulá y tratá de adivinar la palabra."), game.hint && el("p", {}, "Categoría: ", el("b", {}, game.cat))]
          : [el("p", { class: "soft" }, game.cat), el("p", {}, "Tu palabra es"), el("p", { class: "word" }, game.word)]),
    guard(btn("Ocultar", () => { game.turn++; if (game.turn < game.players.length) { persist(); deal(); } else go("clues"); }, "primary")));
}
function clues() {
  const clock = el("p", { class: "big", role: "timer" });
  let left = game.minutes * 60;
  const paint = () => clock.textContent = left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "⏰";
  const starter = game.alive.includes(game.starter) ? game.starter : game.alive[0];
  screen(el("h2", {}, "Ronda de pistas"),
    el("div", { class: "center" }, el("p", {}, "Empieza"), el("p", { class: "name" }, starter),
      el("p", { class: "soft" }, "Cada uno dice una pista, siguiendo la ronda. Después, a debatir."),
      game.minutes > 0 && clock),
    btn("Votar", () => go("vote"), "primary"),
    btn("Salir al inicio", home, "link"));
  if (game.minutes > 0) {
    paint();
    const endAt = Date.now() + left * 1000;
    timerId = setInterval(() => {
      left = Math.max(0, Math.round((endAt - Date.now()) / 1000)); paint();
      if (!left) { clearInterval(timerId); navigator.vibrate?.([300, 150, 300]); }
    }, 500);
  }
}
function vote() {
  screen(el("h2", {}, "¿A quién votaron?"), el("p", { class: "soft" }, "Cuenten a la vez y señalen. Si hay empate, voten de nuevo."),
    el("div", { class: "grid" }, game.alive.map(p => btn(p, () => confirmVote(p)))),
    el("div", { class: "spacer" }), btn("Otra ronda de pistas", () => go("clues"), "link"));
}
function confirmVote(p) {
  screen(el("div", { class: "center" }, el("p", {}, "¿Sacamos a"), el("p", { class: "name" }, p + "?")),
    guard(btn("Sí, revelar", () => {
      game.alive = game.alive.filter(x => x !== p); game.out = p;
      if (game.impostors.includes(p)) return go("caught");
      const imps = game.alive.filter(x => game.impostors.includes(x)).length;
      if (imps >= game.alive.length - imps) return finish("impostor");
      // Era inocente y el juego sigue
      game.phase = "clues"; game.starter = game.alive[random(game.alive.length)]; persist();
      screen(el("div", { class: "center" }, el("p", { class: "big" }, "😇"), el("p", { class: "name" }, p), el("p", {}, "era inocente. El Impostor sigue entre ustedes.")),
        btn("Seguir jugando", clues, "primary"));
    }, "danger")),
    btn("No, volver", vote));
}
function caught() {
  screen(el("div", { class: "center" }, el("p", { class: "big" }, "🎯"), el("p", { class: "name" }, game.out), el("p", { class: "impostor" }, "¡era impostor!"),
    el("p", {}, "Última chance: decí en voz alta cuál creés que es la palabra. El grupo decide si acertaste.")),
    guard(btn("No acertó", () => {
      if (!game.alive.some(x => game.impostors.includes(x))) return finish("grupo");
      game.starter = game.alive[random(game.alive.length)]; go("clues");
    }, "primary")),
    guard(btn("¡Acertó la palabra!", () => finish("impostor"), "danger")));
}
function finish(result) {
  for (const p of game.players) {
    const isImp = game.impostors.includes(p);
    const pts = result === "grupo" ? (isImp ? 0 : 1) : (isImp ? 2 : 0);
    scores[p] = (scores[p] || 0) + pts;
  }
  game.result = result; go("winner");
}
function end() {
  const groupWins = game.result === "grupo";
  screen(el("div", { class: "center" }, el("p", { class: "big" }, groupWins ? "🎉" : "🕵️"),
    el("h1", {}, groupWins ? "¡Ganó el grupo!" : "¡Ganó el Impostor!"),
    el("p", {}, game.impostors.length > 1 ? "Los impostores eran " : "El impostor era ", el("b", {}, game.impostors.join(" y "))),
    el("p", {}, "La palabra era"), el("p", { class: "word" }, game.word)),
    btn("Jugar otra", () => { cfg.players.length >= 3 ? newRound() : playersScreen(); }, "primary"),
    btn("Ver puntajes", scoreScreen),
    btn("Cambiar jugadores o categorías", () => { game = null; persist(); playersScreen(); }, "link"));
}
function scoreScreen() {
  const rows = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  screen(el("h2", {}, "Puntajes"),
    rows.map(([p, s], i) => el("div", { class: "card row" }, el("span", {}, i === 0 && s > 0 ? "👑" : `${i + 1}.`), el("span", { class: "grow" }, p), el("b", {}, String(s)))),
    el("div", { class: "spacer" }),
    btn("Volver", () => game && game.phase === "winner" ? end() : home(), "primary"),
    btn("Borrar puntajes", () => { if (confirm("¿Borrar todos los puntajes?")) { scores = {}; persist(); home(); } }, "link"));
}

addEventListener("beforeinstallprompt", e => { e.preventDefault(); installEvent = e; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
home();
