/* 桜 — Santa is late, but he brought Nico a Sakura Pavilion.
   Scenes: lantern → letter → furoshiki gift → reveal → build → omikuji. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const store = {
    get(k, d) { try { const v = localStorage.getItem("nico:" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("nico:" + k, JSON.stringify(v)); } catch (e) {} },
  };

  /* ------------------------------------------------------------ words */
  const T = {
    pt: {
      docTitle: "Para o Nico · 桜",
      lanternHint: "Toca na lanterna para a acender 🏮",
      lanternAria: "Acender a lanterna",
      letterTitle: "Querido Nico,",
      letter1: "O Pai Natal chegou atrasado este ano… 🎅",
      letter2: "Diz que se perdeu entre as cerejeiras de Quioto e ficou demasiado tempo a ver as pétalas cair.",
      letter3: "Mas não veio de mãos vazias: trouxe-te um presente que se constrói peça a peça.",
      letterSign: "— Pai Natal (atrasado, mas com estilo)",
      openGift: "Ver o presente 🎁",
      giftHint: "Puxa o nó para baixo para desatar o furoshiki",
      giftHint2: "(ou agita o telemóvel)",
      knotAria: "Desatar o nó do presente",
      revealEyebrow: "O teu presente é…",
      heroAlt: "Sakura Pavilion, puzzle 3D em madeira",
      revealSub: "Puzzle 3D em madeira · Rolife",
      pieces: "peças", time: "de montagem", difficulty: "dificuldade",
      petalHint: "Toca nas pétalas 🌸",
      explore: "Explorar",
      buildTitle: "Do caos à calma",
      buildSub: "Arrasta para montar o pavilhão",
      buildAria: "Montar o pavilhão",
      parts: "Peças", done: "Montado",
      built: "Montado! Agora é a tua vez ✨",
      cap1: "Peça a peça, sem cola nem pressa",
      cap2: "Cerejeiras em camadas de madeira",
      cap3: "Um pavilhão à beira do lago",
      cap4: "Fica lindo na estante ou na secretária",
      swipe: "← desliza →",
      next: "Uma última surpresa",
      omiTitle: "Tira o teu omikuji",
      omiText: "No Japão tira-se um omikuji, um papelinho da sorte. Agita o telemóvel ou toca na caixa.",
      omiAria: "Tirar um omikuji",
      daikichi: "Daikichi · Grande sorte",
      fortunes: [
        "Grande sorte! Vêm aí 235 peças de calma e um pavilhão eterno na tua estante.",
        "As cerejeiras florescem para quem tem paciência. Tens 3 horas de zen pela frente.",
        "Sorte excelente: nenhuma peça vai faltar (mas conta-as na mesma).",
        "O novo ano traz viagens, chá quente e pétalas a cair à tua volta.",
      ],
      merry: "Feliz Natal, Nico! 🎄",
      again: "Ver o presente outra vez",
    },
    en: {
      docTitle: "For Nico · 桜",
      lanternHint: "Tap the lantern to light it 🏮",
      lanternAria: "Light the lantern",
      letterTitle: "Dear Nico,",
      letter1: "Santa is running late this year… 🎅",
      letter2: "He says he got lost among the cherry trees of Kyoto and spent far too long watching the petals fall.",
      letter3: "But he didn't come empty-handed: he brought you a gift you build piece by piece.",
      letterSign: "— Santa (late, but in style)",
      openGift: "See the gift 🎁",
      giftHint: "Pull the knot down to untie the furoshiki",
      giftHint2: "(or shake your phone)",
      knotAria: "Untie the gift's knot",
      revealEyebrow: "Your gift is…",
      heroAlt: "Sakura Pavilion, a 3D wooden puzzle",
      revealSub: "3D wooden puzzle · Rolife",
      pieces: "pieces", time: "to build", difficulty: "difficulty",
      petalHint: "Tap the petals 🌸",
      explore: "Explore",
      buildTitle: "From chaos to calm",
      buildSub: "Drag to build the pavilion",
      buildAria: "Build the pavilion",
      parts: "Pieces", done: "Built",
      built: "Built! Now it's your turn ✨",
      cap1: "Piece by piece, no glue, no rush",
      cap2: "Cherry trees in layers of wood",
      cap3: "A pavilion by the lake",
      cap4: "Lovely on a shelf or a desk",
      swipe: "← swipe →",
      next: "One last surprise",
      omiTitle: "Draw your omikuji",
      omiText: "In Japan you draw an omikuji, a little paper fortune. Shake your phone or tap the box.",
      omiAria: "Draw an omikuji",
      daikichi: "Daikichi · Great blessing",
      fortunes: [
        "Great luck! 235 pieces of calm are coming, and a pavilion to keep on your shelf forever.",
        "Cherry trees bloom for the patient. You have 3 hours of zen ahead.",
        "Excellent fortune: no piece will be missing (count them anyway).",
        "The new year brings travels, warm tea and petals falling all around you.",
      ],
      merry: "Merry Christmas, Nico! 🎄",
      again: "See the gift again",
    },
  };
  let lang = store.get("lang", (navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
  const t = (k) => T[lang][k] ?? T.pt[k] ?? k;
  function applyLang() {
    document.documentElement.lang = lang;
    document.title = t("docTitle");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => { const [attr, key] = pair.split(":"); el.setAttribute(attr, t(key)); });
    });
    $("lang").textContent = lang === "pt" ? "EN" : "PT";
    if (!$("fortune").hidden) $("f-text").textContent = t("fortunes")[fortuneIdx];
  }
  $("lang").addEventListener("click", () => { lang = lang === "pt" ? "en" : "pt"; store.set("lang", lang); applyLang(); chime(4); });

  /* ------------------------------------------------- koto-ish sounds */
  let ac = null, muted = store.get("muted", false);
  const SCALE = [293.66, 311.13, 392.0, 440.0, 466.16, 587.33, 622.25, 783.99]; // D In scale (Japanese miyako-bushi)
  function audio() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === "suspended") ac.resume(); return ac; }
  function pluck(freq, when = 0, vol = 0.22) {
    const a = audio(); if (!a || muted) return;
    // Karplus–Strong string: a short noise burst through a tuned feedback delay
    const dur = 1.8, sr = a.sampleRate, len = Math.floor(sr * dur), buf = a.createBuffer(1, len, sr), d = buf.getChannelData(0);
    const period = Math.max(2, Math.round(sr / freq)), ring = new Float32Array(period);
    for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
    let p = 0;
    for (let i = 0; i < len; i++) { const next = (p + 1) % period; ring[p] = 0.996 * 0.5 * (ring[p] + ring[next]); d[i] = ring[p]; p = next; }
    const src = a.createBufferSource(), g = a.createGain();
    src.buffer = buf; g.gain.value = vol; src.connect(g).connect(a.destination);
    src.start(a.currentTime + when);
  }
  const chime = (i) => pluck(SCALE[(i + SCALE.length) % SCALE.length]);
  function arpeggio(notes = [0, 2, 3, 5, 7], gap = 0.12) { notes.forEach((n, i) => pluck(SCALE[n], i * gap, 0.2)); }
  function refreshSound() { $("sound").classList.toggle("off", muted); $("sound").setAttribute("aria-pressed", String(!muted)); }
  $("sound").addEventListener("click", () => { muted = !muted; store.set("muted", muted); refreshSound(); if (!muted) chime(2); });
  const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };

  /* ----------------------------------------------- sky: snow → petals */
  const cv = $("sky"), g = cv.getContext("2d");
  let W = 0, H = 0, DPR = 1, mode = "snow", flakes = [];
  function resize() { DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight; cv.width = W * DPR; cv.height = H * DPR; g.setTransform(DPR, 0, 0, DPR, 0, 0); }
  addEventListener("resize", resize); resize();
  function spawn(kind, y) {
    return kind === "snow"
      ? { kind, x: Math.random() * W, y: y ?? -10, r: 1 + Math.random() * 2.4, vy: 0.4 + Math.random() * 0.9, vx: (Math.random() - 0.5) * 0.4, ph: Math.random() * 6 }
      : { kind, x: Math.random() * W, y: y ?? -20, r: 6 + Math.random() * 7, vy: 0.6 + Math.random() * 1.1, vx: 0.3 + Math.random() * 0.8, ph: Math.random() * 6, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.06, pop: 0 };
  }
  function fill(kind, n) { for (let i = 0; i < n; i++) flakes.push(spawn(kind, Math.random() * H)); }
  fill("snow", Math.round(Math.min(140, W * H / 5000)));
  function setMode(m) {
    mode = m;
    // the old particles drift away; the new kind comes in from the top
    for (let i = 0; i < 70; i++) flakes.push(spawn(m, -Math.random() * H * 0.6));
  }
  function burst(x, y, n = 40) {
    for (let i = 0; i < n; i++) { const f = spawn("petal", y); f.x = x; f.vx = (Math.random() - 0.5) * 9; f.vy = -2 - Math.random() * 6; f.burst = true; flakes.push(f); }
  }
  function drawPetal(f) {
    g.save(); g.translate(f.x, f.y); g.rotate(f.rot); g.scale(1, 0.55 + 0.45 * Math.sin(f.ph));
    const r = f.r * (1 + f.pop * 0.6);
    g.globalAlpha = 1 - f.pop;
    const gr = g.createLinearGradient(-r, 0, r, 0); gr.addColorStop(0, "#ffd8e2"); gr.addColorStop(1, "#f08aa6");
    g.fillStyle = gr; g.beginPath();
    g.moveTo(0, -r); g.bezierCurveTo(r, -r, r, r * 0.6, 0, r); g.bezierCurveTo(-r, r * 0.6, -r, -r, 0, -r); g.fill();
    g.fillStyle = "rgba(255,255,255,.55)"; g.beginPath(); g.moveTo(0, -r * 0.9); g.lineTo(r * 0.12, -r * 0.55); g.lineTo(-r * 0.12, -r * 0.55); g.fill();
    g.restore();
  }
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(2.5, (now - last) / 16.7); last = now;
    g.clearRect(0, 0, W, H);
    const want = mode === "snow" ? 140 : 46;
    let alive = 0;
    for (let i = flakes.length - 1; i >= 0; i--) {
      const f = flakes[i];
      f.ph += 0.03 * dt;
      if (f.burst) { f.vy += 0.18 * dt; f.vx *= 0.97; if (f.vy > 1.6) { f.burst = false; } }
      f.x += (f.vx + Math.sin(f.ph) * (f.kind === "snow" ? 0.3 : 0.8)) * dt; f.y += f.vy * dt;
      if (f.kind === "petal") { f.rot += f.vr * dt; if (f.pop) f.pop = Math.min(1, f.pop + 0.06 * dt); drawPetal(f); }
      else {
        if (mode !== "snow") f.a = (f.a ?? 0.85) - 0.012 * dt; // spring has come: the snow melts away
        g.globalAlpha = Math.max(0, f.a ?? 0.85); g.fillStyle = "#fff"; g.beginPath(); g.arc(f.x, f.y, f.r, 0, 7); g.fill(); g.globalAlpha = 1;
      }
      const out = f.y > H + 30 || f.x > W + 40 || f.x < -40 || f.pop >= 1 || (f.a !== undefined && f.a <= 0);
      if (out) {
        if (f.kind === mode && !f.burst && alive < want) { Object.assign(f, spawn(mode)); alive++; } else flakes.splice(i, 1);
      } else if (f.kind === mode) alive++;
    }
    while (alive < want && flakes.length < 220) { flakes.push(spawn(mode)); alive++; }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  // tap a petal: it pops with a chime
  addEventListener("pointerdown", (e) => {
    if (mode !== "petal" || e.target.closest("button, input, a, .gallery")) return;
    let best = null, bd = 44 * 44;
    for (const f of flakes) { if (f.kind !== "petal" || f.pop) continue; const d = (f.x - e.clientX) ** 2 + (f.y - e.clientY) ** 2; if (d < bd) { bd = d; best = f; } }
    if (best) { best.pop = 0.01; chime(Math.floor(Math.random() * SCALE.length)); buzz(8); }
  });

  /* ---------------------------------------------------------- scenes */
  const ORDER = ["s-lantern", "s-letter", "s-gift", "s-reveal", "s-build", "s-omikuji"];
  let current = 0;
  function go(id) {
    const i = ORDER.indexOf(id);
    document.querySelectorAll(".scene").forEach((s) => s.classList.toggle("active", s.id === id));
    current = i;
    document.querySelectorAll("#dots li").forEach((d, k) => d.classList.toggle("on", k <= i));
    if (i >= 3 && mode !== "petal") { document.body.classList.add("spring"); setMode("petal"); document.querySelector('meta[name="theme-color"]').content = "#f7cfd9"; }
    const scene = $(id); if (scene.classList.contains("scroll")) scene.scrollTop = 0;
  }

  // shake detection (works after the first tap on iPhone, which asks for motion access)
  let onShake = null, lastShake = 0;
  function askMotion() {
    const DM = window.DeviceMotionEvent;
    if (DM && typeof DM.requestPermission === "function") DM.requestPermission().then((s) => { if (s === "granted") listenMotion(); }).catch(() => {});
    else listenMotion();
  }
  let listening = false;
  function listenMotion() {
    if (listening) return; listening = true;
    addEventListener("devicemotion", (e) => {
      const a = e.accelerationIncludingGravity; if (!a) return;
      const m = Math.hypot(a.x || 0, a.y || 0, a.z || 0);
      if (m > 24 && performance.now() - lastShake > 1200 && onShake) { lastShake = performance.now(); onShake(); }
    });
  }

  // 1 · light the lantern
  $("lantern").addEventListener("click", () => {
    audio(); askMotion();
    $("lantern").classList.add("lit"); arpeggio([0, 2, 4]); buzz(20);
    setTimeout(() => go("s-letter"), 1300);
  });

  // 2 · letter → gift
  $("to-gift").addEventListener("click", () => { chime(3); go("s-gift"); onShake = untie; });

  // 3 · untie the furoshiki: drag the knot down (or tap it three times, or shake)
  const knot = $("knot"), gift = $("gift");
  let drag = null, taps = 0, opened = false;
  knot.addEventListener("pointerdown", (e) => { drag = { y: e.clientY }; knot.setPointerCapture(e.pointerId); chime(1); });
  knot.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const dy = Math.max(0, Math.min(110, e.clientY - drag.y));
    knot.style.transform = `translateY(${dy}px)`;
    if (dy > 90) { drag = null; untie(); }
  });
  const endDrag = () => { if (drag) { drag = null; knot.style.transform = ""; } };
  knot.addEventListener("pointerup", endDrag); knot.addEventListener("pointercancel", endDrag);
  knot.addEventListener("click", () => {
    if (opened) return;
    taps++; gift.classList.remove("wiggle"); void gift.offsetWidth; gift.classList.add("wiggle"); chime(taps);
    if (taps >= 3) untie();
  });
  function untie() {
    if (opened) return; opened = true; onShake = null;
    gift.classList.add("open"); $("gift-hint").style.visibility = "hidden";
    buzz([30, 40, 60]); arpeggio([0, 2, 3, 4, 5, 7], 0.1);
    const r = gift.getBoundingClientRect();
    setTimeout(() => { setMode("petal"); document.body.classList.add("spring"); burst(r.left + r.width / 2, r.top + r.height * 0.4, 60); }, 600);
    setTimeout(() => go("s-reveal"), 2200);
  }

  // 4 · reveal → build
  $("to-build").addEventListener("click", () => { chime(5); go("s-build"); });

  // 5 · drag from the loose pieces to the finished pavilion
  const range = $("build"), parts = document.querySelector(".a-parts"), assemble = $("assemble");
  let built = false;
  range.addEventListener("input", () => {
    const p = range.value / 100;
    parts.style.opacity = String(1 - p);
    parts.style.filter = `blur(${p * 6}px)`;
    parts.style.transform = `scale(${1 + p * 0.12}) rotate(${p * -4}deg)`;
    if (Math.round(p * 10) !== Math.round((p - 0.01) * 10)) chime(Math.round(p * 7));
    if (p >= 1 && !built) {
      built = true; assemble.classList.add("done"); buzz([20, 30, 40]); arpeggio([3, 4, 5, 6, 7], 0.09);
      const r = assemble.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 40);
    } else if (p < 1 && built) { built = false; assemble.classList.remove("done"); }
  });
  $("to-omikuji").addEventListener("click", () => { chime(6); go("s-omikuji"); onShake = drawFortune; });

  // 6 · omikuji fortune
  let fortuneIdx = 0, drawn = false;
  function drawFortune() {
    if (drawn) return; drawn = true; onShake = null;
    const box = $("omibox");
    box.classList.add("shake"); buzz([40, 60, 40]);
    for (let k = 0; k < 6; k++) setTimeout(() => chime(k % 3), k * 110);
    setTimeout(() => { box.classList.add("drawn"); chime(5); }, 1250);
    setTimeout(() => {
      fortuneIdx = Math.floor(Math.random() * T.pt.fortunes.length);
      $("f-text").textContent = t("fortunes")[fortuneIdx];
      $("fortune").hidden = false; box.hidden = true;
      arpeggio([0, 2, 3, 4, 5, 7, 6, 7], 0.11);
      const r = $("fortune").getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 50);
      setTimeout(() => { $("finale").hidden = false; }, 900);
    }, 2100);
  }
  $("omibox").addEventListener("click", drawFortune);
  $("again").addEventListener("click", () => {
    drawn = false; $("omibox").hidden = false; $("omibox").classList.remove("shake", "drawn");
    $("fortune").hidden = true; $("finale").hidden = true;
    go("s-reveal");
  });

  applyLang(); refreshSound();
})();
