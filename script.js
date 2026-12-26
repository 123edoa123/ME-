/* =========================================================
   Edo · Portfolio – script.js (JavaScript vanilla)
   Sezioni:
   1. DATI MODIFICABILI (GAMES, SKILLS, frasi hero)
   2. Rendering di giochi e skills
   3. Effetti (typing, sfondo, reveal, menu)
   4. Protezioni leggere anti-copia
   ========================================================= */

"use strict";

/* ---------------------------------------------------------
   1. DATI MODIFICABILI
   --------------------------------------------------------- */

/* Frasi che scrivono da sole nell'hero */
const HERO_PHRASES = [
  "Gamer.",
  "Programmatore in crescita.",
  "Vibe Coder.",
  "Sempre curioso."
];

/* ---- GIOCHI ----
   Aggiungi i tuoi giochi qui. Campi:
   - name:     nome del gioco
   - desc:     breve descrizione tua
   - appid:    ID Steam del gioco (lo trovi nell'URL del negozio:
               store.steampowered.com/app/<APPID>/). Serve per caricare
               la copertina ufficiale dal CDN di Steam.
   - hours:    (facoltativo) ore di gioco, es. "120 h"
   - favorite: true per evidenziare i giochi che giochi di più
   Esempio:
   { name: "Nome Gioco", desc: "Perché lo adoro", appid: 12345, hours: "120 h", favorite: true }
*/
const GAMES = [
  { name: "Call of Duty",              desc: "Sparatutto in prima persona, tra campagna e multiplayer.",  appid: 1938090, favorite: true },
  { name: "Rainbow Six Siege",         desc: "Sparatutto tattico a squadre, 5 contro 5.",                 appid: 359550,  favorite: true },
  { name: "Phasmophobia",              desc: "Horror cooperativo a caccia di fantasmi.",                  appid: 739630,  favorite: true },
  { name: "Sons Of The Forest",        desc: "Survival horror open world, da solo o in coop.",            appid: 1326470, favorite: true },
  { name: "Arma Reforger",             desc: "Simulazione militare realistica e multiplayer.",            appid: 1874880 },
  { name: "Euro Truck Simulator 2",    desc: "Simulatore di guida di camion per le strade europee.",      appid: 227300 },
  { name: "Assetto Corsa",             desc: "Simulatore di guida realistico, tra auto e circuiti.",      appid: 244210 },
  { name: "CarX Drift Racing Online",  desc: "Drifting online con auto personalizzabili.",                appid: 635260 }
];

/* ---- LIBRERIA ----
   Altri giochi, solo i nomi, già in ordine di tempo di gioco.
   Per aggiungerne uno basta una riga. */
const LIBRARY = [
  "The Forest", "Subnautica", "Red Dead Redemption 2", "Supermarket Together", "Ready or Not",
  "The Sims 4", "Schedule I", "DiRT Rally 2.0", "Dead by Daylight", "FOR HONOR", "Sea of Thieves",
  "Farming Simulator 22", "Counter-Strike 2", "War Thunder", "American Truck Simulator",
  "DCS World Steam Edition", "Microsoft Flight Simulator (2020)", "BeamNG.drive", "Subnautica 2",
  "Titanfall 2", "Green Hell", "Among Us", "Fallout 76", "A Way Out", "Call of Duty: Modern Warfare",
  "Wallpaper Alive", "Garry's Mod", "Human Fall Flat", "HITMAN World of Assassination",
  "Subnautica: Below Zero", "SWAT Commander: Prologue", "Dead Island 2", "Arma 3",
  "Bus Simulator 21 Next Stop", "GeoGuessr Steam Edition", "Squad", "SnowRunner",
  "SCP: Secret Laboratory", "Buckshot Roulette", "Far Cry Primal", "Fishing Planet", "R.E.P.O.",
  "Goat Simulator 3", "Geometry Dash", "One-armed robber", "Construction Simulator", "Crosshair V2",
  "PAYDAY 2", "Wallpaper Engine", "DON'T SCREAM TOGETHER", "Battlefield 2042", "Icarus", "skate.",
  "RV There Yet?", "SOS OPS!", "Detroit: Become Human", "The Witcher 3: Wild Hunt — Remastered",
  "No More Room in Hell", "FPV.SkyDive", "Rec Room", "Resident Evil 3", "World War 3",
  "Ghost Janitors Demo", "Battlefield 6", "VRChat", "Vigor", "Trailmakers", "World of Warships",
  "Ancestors: The Humankind Odyssey", "Stumble Guys", "World of Tanks", "Chained Together",
  "Pyroworks", "Train Sim World 5", "Ultimate Custom Night", "War Robots: Frontiers",
  "Offroad Mechanic Simulator: Prologue - First Job", "Demolish & Build 3 Prologue",
  "Lossless Scaling", "Nuclear Nightmare", "Come Home", "Aimlabs", "Apex Legends", "Airline Manager",
  "Escape Memoirs: Mini Stories", "FRESHMAN", "FUCK HITLER", "Professional Ship Simulator Demo",
  "Burger", "Halo: The Master Chief Collection", "RaceRoom Racing Experience", "Did You See That? Demo"
];

/* ---- SKILLS ----
   status: "known"    = lo conosco
           "learning" = lo sto imparando (non sono ancora esperto)
   level:  numero di tacche accese da 1 a 4 (indicatore visivo, NON una percentuale).
   Per spostare un linguaggio tra le due categorie cambia solo "status". */
const SKILLS = [
  { name: "HTML",       status: "known",    level: 3, note: "Lo conosco e lo uso nei miei progetti." },
  { name: "Python",     status: "known",    level: 3, note: "Lo conosco e continuo a praticarlo." },
  { name: "JavaScript", status: "learning", level: 3, note: "In fase di apprendimento." },
  { name: "Java",       status: "learning", level: 3, note: "In fase di apprendimento." },
  { name: "C#",         status: "learning", level: 3, note: "In fase di apprendimento." },
  { name: "C++",        status: "learning", level: 3, note: "In fase di apprendimento." }
];
const SKILL_MAX_LEVEL = 4;

/* ---------------------------------------------------------
   2. RENDERING (creato con textContent: niente HTML iniettato)
   --------------------------------------------------------- */

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

/* Giochi */
function renderGames() {
  const box = document.getElementById("games");
  if (!box) return;

  if (!GAMES.length) {
    box.appendChild(el("div", "games-empty",
      "Giochi in arrivo."));
    return;
  }

  /* I giochi preferiti vengono mostrati per primi */
  const sorted = [...GAMES].sort((a, b) => Number(!!b.favorite) - Number(!!a.favorite));

  sorted.forEach(game => {
    const card = el("article", "game reveal" + (game.favorite ? " top" : ""));
    const cover = el("div", "game-cover");

    if (game.appid) {
      const img = document.createElement("img");
      img.src = "https://cdn.cloudflare.steamstatic.com/steam/apps/" + encodeURIComponent(game.appid) + "/header.jpg";
      img.alt = "Copertina di " + game.name;
      img.loading = "lazy";
      img.draggable = false;
      img.addEventListener("error", () => { img.remove(); cover.appendChild(el("span", "mono", game.name)); });
      cover.appendChild(img);
    } else {
      cover.appendChild(el("span", "mono", game.name));
    }
    if (game.favorite) cover.appendChild(el("span", "game-badge", "★ PIÙ GIOCATO"));

    const info = el("div", "game-info");
    info.appendChild(el("h3", "", game.name));
    if (game.desc) info.appendChild(el("p", "", game.desc));
    if (game.hours) info.appendChild(el("p", "game-hours", game.hours));

    card.append(cover, info);
    box.appendChild(card);
  });
}

/* Libreria (solo nomi) */
function renderLibrary() {
  const list = document.getElementById("library-list");
  const count = document.getElementById("library-count");
  if (!list) return;
  LIBRARY.forEach(name => list.appendChild(el("li", "", name)));
  if (count) count.textContent = String(GAMES.length + LIBRARY.length);
}

/* Skills */
function renderSkills() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  /* Prima quelli che conosco, poi quelli in apprendimento */
  const ordered = [...SKILLS.filter(s => s.status === "known"), ...SKILLS.filter(s => s.status !== "known")];

  ordered.forEach(skill => {
    const known = skill.status === "known";
    const card = el("article", "skill reveal " + (known ? "known" : "learning"));

    const head = el("div", "skill-head");
    head.append(el("span", "skill-name", skill.name), el("span", "skill-tag", known ? "LO CONOSCO" : "IN APPRENDIMENTO"));

    const pips = el("div", "pips");
    pips.setAttribute("role", "img");
    pips.setAttribute("aria-label", skill.name + ": " + (known ? "linguaggio che conosco" : "linguaggio che sto imparando") +
      ", livello " + skill.level + " su " + SKILL_MAX_LEVEL);
    for (let i = 1; i <= SKILL_MAX_LEVEL; i++) pips.appendChild(el("span", "pip" + (i <= skill.level ? " on" : "")));

    card.append(head, pips);
    if (skill.note) card.appendChild(el("p", "skill-note", skill.note));
    grid.appendChild(card);
  });
}

/* ---------------------------------------------------------
   3. EFFETTI
   --------------------------------------------------------- */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Effetto "macchina da scrivere" */
function startTyping() {
  const target = document.getElementById("typed");
  if (!target) return;
  if (reduceMotion) { target.textContent = HERO_PHRASES.join(" "); return; }

  let p = 0, c = 0, deleting = false;
  (function tick() {
    const phrase = HERO_PHRASES[p];
    c += deleting ? -1 : 1;
    target.textContent = phrase.slice(0, c);
    let delay = deleting ? 40 : 85;
    if (!deleting && c === phrase.length) { deleting = true; delay = 1400; }
    else if (deleting && c === 0) { deleting = false; p = (p + 1) % HERO_PHRASES.length; delay = 350; }
    setTimeout(tick, delay);
  })();
}

/* Sfondo a particelle collegate */
function startBackground() {
  const canvas = document.getElementById("bg-canvas");
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext("2d");
  let w, h, dots;
  const colors = ["139,92,246", "34,211,238"];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.floor((w * h) / 24000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      c: colors[Math.floor(Math.random() * colors.length)]
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    dots.forEach((d, i) => {
      d.x += d.vx; d.y += d.vy;
      if (d.x < 0 || d.x > w) d.vx *= -1;
      if (d.y < 0 || d.y > h) d.vy *= -1;
      ctx.beginPath();
      ctx.arc(d.x, d.y, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(" + d.c + ",0.9)";
      ctx.fill();
      for (let j = i + 1; j < dots.length; j++) {
        const o = dots[j], dx = d.x - o.x, dy = d.y - o.y, dist = Math.hypot(dx, dy);
        if (dist < 130) {
          ctx.strokeStyle = "rgba(" + d.c + "," + (0.18 * (1 - dist / 130)) + ")";
          ctx.beginPath(); ctx.moveTo(d.x, d.y); ctx.lineTo(o.x, o.y); ctx.stroke();
        }
      }
    });
    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  frame();
}

/* Elementi che compaiono scorrendo */
function startReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach(i => i.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  items.forEach(i => io.observe(i));
}

/* Menu mobile + voce attiva */
function startNav() {
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.getElementById("nav-links");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const links = [...menu.querySelectorAll("a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (!("IntersectionObserver" in window)) return;
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
      }
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  sections.forEach(s => spy.observe(s));
}

/* Musica di sottofondo
   I browser non permettono di far partire l'audio da soli all'apertura di una
   pagina: serve un click. Per questo all'ingresso compare una schermata con
   "Entra con la musica", e quel click avvia la colonna sonora.
   - Se esiste il file assets/music.mp3 viene riprodotto in loop a volume BASSO
     (MUSIC.volume, da 0 a 1).
   - Altrimenti si usa il player Spotify: Spotify non permette di regolare il
     volume dal sito e senza accesso a Spotify riproduce solo un'anteprima di
     30 secondi. L'avvio automatico dipende dal browser; se non parte, basta
     premere play sul player. */
const MUSIC = {
  file: "assets/music.mp3",
  spotifyId: "2GLGA7ft10VV1kO3L0f8oO",
  volume: 0.12
};

function startMusic() {
  const root = document.getElementById("music");
  const btn = document.getElementById("music-btn");
  const panel = document.getElementById("music-panel");
  const embed = document.getElementById("music-embed");
  const gate = document.getElementById("gate");
  const gateYes = document.getElementById("gate-yes");
  const gateNo = document.getElementById("gate-no");
  if (!root || !btn || !panel || !embed) return;

  let mode = "embed";
  let audio = null;
  let wantsPlay = true;
  let controller = null;
  let spotifyApi = null;

  /* Preferenze della sessione (se lo storage non è disponibile, si ignora) */
  function store(key, value) {
    try { sessionStorage.setItem(key, value); } catch (e) { /* ignora */ }
  }
  function read(key) {
    try { return sessionStorage.getItem(key); } catch (e) { return null; }
  }
  const isOff = () => read("music-off") === "1";
  const gateSeen = () => read("music-gate") === "1";

  /* ---- Player Spotify ---- */
  function loadSpotifyApi() {
    if (spotifyApi) return spotifyApi;
    spotifyApi = new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error("timeout")), 6000);
      window.onSpotifyIframeApiReady = api => { clearTimeout(timer); resolve(api); };
      const s = document.createElement("script");
      s.src = "https://open.spotify.com/embed/iframe-api/v1";
      s.async = true;
      s.onerror = () => { clearTimeout(timer); reject(new Error("errore")); };
      document.head.appendChild(s);
    });
    return spotifyApi;
  }

  function plainFrame() {
    embed.textContent = "";
    const frame = document.createElement("iframe");
    frame.src = "https://open.spotify.com/embed/track/" + encodeURIComponent(MUSIC.spotifyId) + "?utm_source=generator&theme=0";
    frame.title = "Player Spotify";
    frame.width = "100%";
    frame.height = "80";
    frame.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    frame.style.border = "0";
    frame.style.borderRadius = "12px";
    embed.appendChild(frame);
  }

  function mountEmbed(autoplay) {
    if (controller) { if (autoplay) controller.play(); return; }
    if (embed.firstChild) return;
    const target = document.createElement("div");
    embed.appendChild(target);
    loadSpotifyApi().then(api => {
      api.createController(target, { uri: "spotify:track:" + MUSIC.spotifyId, width: "100%", height: 80 }, ctrl => {
        controller = ctrl;
        if (autoplay) ctrl.addListener("ready", () => ctrl.play());
      });
    }).catch(plainFrame);
  }

  function setPanel(open) {
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  }

  function togglePanel() {
    const open = panel.hidden;
    setPanel(open);
    if (open) mountEmbed(false);
  }

  /* ---- File audio locale ---- */
  function setPlaying(playing) {
    root.classList.toggle("playing", playing);
    btn.setAttribute("aria-pressed", String(playing));
    btn.setAttribute("aria-label", playing ? "Metti in pausa la musica" : "Riproduci la musica");
  }

  function tryPlay() {
    if (!audio) return Promise.resolve();
    return audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }

  /* Dopo un ricaricamento della pagina: riprova, o parte al primo gesto */
  function armAutostart() {
    tryPlay().then(() => {
      if (!audio.paused) return;
      const events = ["pointerdown", "keydown", "touchstart"];
      const kick = () => {
        events.forEach(e => window.removeEventListener(e, kick));
        if (wantsPlay) tryPlay();
      };
      events.forEach(e => window.addEventListener(e, kick, { once: true, passive: true }));
    });
  }

  function initFile() {
    mode = "file";
    audio = new Audio(MUSIC.file);
    audio.loop = true;
    audio.volume = MUSIC.volume;
    wantsPlay = !isOff();
    btn.removeAttribute("aria-expanded");
    btn.removeAttribute("aria-controls");
    setPlaying(false);
    if (gateSeen() && wantsPlay) armAutostart();
  }

  function startPlayback() {
    if (mode === "file") {
      wantsPlay = true;
      store("music-off", "0");
      tryPlay();
    } else {
      setPanel(true);
      mountEmbed(true);
    }
  }

  /* ---- Schermata d'ingresso ---- */
  function openGate() {
    if (!gate || !gateYes || !gateNo) return;
    gate.hidden = false;
    document.body.classList.add("gate-open");
    if (mode === "embed") loadSpotifyApi().catch(() => { /* si userà il player semplice */ });
    gateYes.focus();
  }

  function closeGate(withMusic) {
    store("music-gate", "1");
    gate.hidden = true;
    document.body.classList.remove("gate-open");
    if (withMusic) {
      startPlayback();
    } else if (mode === "file") {
      wantsPlay = false;
      store("music-off", "1");
    }
    btn.focus();
  }

  if (gate && gateYes && gateNo) {
    gateYes.addEventListener("click", () => closeGate(true));
    gateNo.addEventListener("click", () => closeGate(false));
    gate.addEventListener("keydown", e => {
      if (e.key === "Escape") { closeGate(false); return; }
      if (e.key === "Tab") {
        /* il focus resta sui due pulsanti finché la schermata è aperta */
        const first = e.shiftKey ? gateYes : gateNo;
        const last = e.shiftKey ? gateNo : gateYes;
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      }
    });
  }

  /* ---- Pulsante flottante ---- */
  btn.addEventListener("click", () => {
    if (mode === "file") {
      if (audio.paused) { wantsPlay = true; store("music-off", "0"); tryPlay(); }
      else { wantsPlay = false; store("music-off", "1"); audio.pause(); setPlaying(false); }
    } else {
      togglePanel();
    }
  });

  /* Controlla se esiste il file locale; poi mostra la schermata d'ingresso */
  const modeReady = (MUSIC.file && window.fetch)
    ? fetch(MUSIC.file, { method: "HEAD" }).then(r => { if (r.ok) initFile(); }).catch(() => { /* resta Spotify */ })
    : Promise.resolve();
  modeReady.then(() => { if (!gateSeen()) openGate(); });
}

/* Copia username Discord */
function startCopyButton() {
  const btn = document.getElementById("copy-discord");
  const name = document.getElementById("discord-name");
  if (!btn || !name) return;
  btn.addEventListener("click", async () => {
    const original = btn.textContent;
    try {
      await navigator.clipboard.writeText(name.textContent.trim());
      btn.textContent = "Copiato ✔";
    } catch {
      btn.textContent = "Copia manualmente";
    }
    setTimeout(() => { btn.textContent = original; }, 1800);
  });
}

/* ---------------------------------------------------------
   4. PROTEZIONI LEGGERE ANTI-COPIA
   Nota: scoraggiano solo la copia casuale. HTML, CSS e JS di un
   sito pubblico restano sempre ispezionabili dal browser.
   Campi di input e navigazione da tastiera restano utilizzabili.
   --------------------------------------------------------- */
function startLightProtection() {
  /* Niente menu contestuale (tasto destro) */
  document.addEventListener("contextmenu", e => e.preventDefault());

  /* Niente trascinamento delle immagini */
  document.addEventListener("dragstart", e => {
    if (e.target instanceof HTMLImageElement) e.preventDefault();
  });

  /* Niente copia/taglio di contenuti decorativi (terminale, hero, nav) */
  document.addEventListener("copy", e => {
    const sel = window.getSelection();
    const node = sel && sel.anchorNode && (sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement);
    if (node && node.closest(".terminal, .hero, .nav, .footer")) e.preventDefault();
  });
}

/* ---------------------------------------------------------
   Avvio
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  renderGames();
  renderLibrary();
  renderSkills();
  startTyping();
  startBackground();
  startReveal();
  startNav();
  startCopyButton();
  startMusic();
  startLightProtection();
});
