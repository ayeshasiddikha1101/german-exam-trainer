"use strict";
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// ---- what is saved: only on this PC, in this browser
let S = { day: 1, done: {}, rate: 0.85, secs: 5, cards: {}, check: null, items: {}, events: [], mins: {}, screen: {}, checks: [], tests: {}, steps: {}, home: {}, texts: {}, mock: {}, mockLog: [], tt: null, ans: {}, rev: {}, rounds: {}, sheets: {}, notes: {}, sent: {}, miss: {}, sday: {}, marks: {}, can: {}, ex: {}, flow: {}, exam: { lv: 1, date: "" }, sim: null, last: "", saved: 0 };
try { S = { ...S, ...JSON.parse(localStorage.getItem("german") || "{}") }; } catch (e) { /* first start */ }
Coach.S = S;
// Records from the first version of the course: its ticked tasks become finished steps, with their minutes.
function upgrade() {
  if (S.v >= 3) return; const had = S.v === 2; S.v = 3;
  const to = [["review"], ["words", "grammar", "speak"], ["locals"], ["dialogue"], ["reply"], "video", "paper", "mission", "extra"], min = [25, 60, 60, 45, 60, 30, 40, 15, 120]; let sum = 0;
  for (const [d, x] of Object.entries(S.done || {})) { const st = (S.steps[d] = S.steps[d] || {}), h = (S.home[d] = S.home[d] || {}); to.forEach((k, i) => { if (x[i]) { sum += min[i]; if (Array.isArray(k)) k.forEach((s) => { st[s] = 1; }); else h[k] = 1; } }); if (Object.values(x).filter(Boolean).length >= 6) st.finish = 1; }
  if (Object.keys(S.mins).length) { if (!had) S.screen = {}; }   // those hours were already counted by the ticks
  else if (sum) S.mins[Coach.date()] = sum;
  if (sum && !S.events.length) S.events.push([Date.now(), "t0.earlier", 1]);
  if (S.check && !S.checks.length) S.checks.push({ date: Coach.date(), right: S.check });
}
// Two copies of the record (browser and file) are put together: nothing that is in one of them gets lost. b = the newer one.
function merge(a, b) {
  const o = { ...a, ...b }, ks = (k) => [...new Set([...Object.keys(a[k] || {}), ...Object.keys(b[k] || {})])];
  for (const k of ["cards", "tests", "texts", "ans", "rev", "rounds", "sheets", "mock", "notes", "marks", "can", "miss"]) o[k] = { ...a[k], ...b[k] };
  for (const k of ["done", "steps", "home", "flow"]) o[k] = Object.fromEntries(ks(k).map((d) => [d, { ...(a[k] || {})[d], ...(b[k] || {})[d] }]));
  for (const k of ["mins", "screen"]) o[k] = Object.fromEntries(ks(k).map((d) => [d, Math.max((a[k] || {})[d] || 0, (b[k] || {})[d] || 0)]));
  o.sday = Object.fromEntries(ks("sday").map((d) => [d, Math.max((a.sday || {})[d] || 0, (b.sday || {})[d] || 0)]));
  o.sent = Object.fromEntries(ks("sent").map((d) => { const x = (a.sent || {})[d] || [0, 0], y = (b.sent || {})[d] || [0, 0]; return [d, x[0] > y[0] ? x : y]; }));
  o.ex = Object.fromEntries(ks("ex").map((d) => { const x = (a.ex || {})[d], y = (b.ex || {})[d]; return [d, !y || (x && x[2] > y[2]) ? x : y]; }));
  for (const k of ["exam", "sim"]) o[k] = !b[k] || ((a[k] || {}).at || 0) > (b[k].at || 0) ? a[k] || b[k] : b[k];
  o.items = Object.fromEntries(ks("items").map((k) => { const x = (a.items || {})[k], y = (b.items || {})[k]; return [k, !y || (x && x[0] > y[0]) ? x : y]; }));
  o.events = [...new Map([...(a.events || []), ...(b.events || [])].map((e) => [e[0] + e[1], e])).values()].sort((x, y) => x[0] - y[0]);
  for (const k of ["checks", "mockLog"]) o[k] = (a[k] || []).length > (b[k] || []).length ? a[k] : b[k] || [];
  o.check = b.check ?? a.check ?? null; o.tt = b.tt || a.tt || null;
  if (a.day && a.day !== b.day && (o.steps[b.day] || {}).finish) o.day = a.day;   // an old tab must not move the course back to a finished day
  return o;
}
upgrade();
let sendT = null;
const latest = () => { try { return localStorage.getItem("german") || JSON.stringify(S); } catch (e) { return JSON.stringify(S); } };   // includes what other tabs saved
const send = () => { clearTimeout(sendT); sendT = null; fetch("progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: latest() }).then((r) => { fileOk = r.ok; }).catch(() => { fileOk = false; }); };
let fileOk = null;
let lastRaw = null; try { lastRaw = localStorage.getItem("german"); } catch (e) { /* private window */ }
const save = () => {
  // Another tab has saved in the meantime: put both together instead of overwriting it.
  try { const raw = localStorage.getItem("german"); if (raw && raw !== lastRaw) { const o = JSON.parse(raw), v = o.v; Object.assign(S, merge(o, S)); if (v !== 3) { S.v = v; upgrade(); } } } catch (e) { /* unreadable: keep this tab's record */ }
  S.saved = Date.now(); try { lastRaw = JSON.stringify(S); localStorage.setItem("german", lastRaw); } catch (e) { /* private window */ } if (!sendT) sendT = setTimeout(send, 3000); };
addEventListener("pagehide", () => { if (sendT) navigator.sendBeacon("progress", new Blob([latest()], { type: "application/json" })); });
// The file and the browser are merged at the start.
addEventListener("load", () => fetch("progress").then((r) => (r.ok ? r.json() : Promise.reject())).then((f) => {
  fileOk = true; if (f.saved && f.saved !== S.saved) { Object.assign(S, f.saved > S.saved ? merge(S, f) : merge(f, S)); upgrade(); if (!S.tt) S.tt = WD.map(() => ({ len: "full", at: "09:00" })); save(); render(); } else if (!f.saved) save();
}).catch(() => { fileOk = false; if (!location.hash || /^#(today|book|exam)$/.test(location.hash)) render(); }));
// Time with the course open and in use: no key or click for 3 minutes = not counted (listening counts).
let lastUse = Date.now(); for (const e of ["click", "keydown", "scroll", "touchstart"]) addEventListener(e, () => { lastUse = Date.now(); }, { passive: true });
setInterval(() => { if (!document.hidden && (Date.now() - lastUse < 18e4 || ("speechSynthesis" in window && speechSynthesis.speaking))) { const d = Coach.date(); S.screen[d] = (S.screen[d] || 0) + 1; save(); } }, 60000);
// ---- German voice
let voice = null;
function pickVoice() {
  const all = speechSynthesis.getVoices().filter((v) => /^de/i.test(v.lang));
  voice = all.find((v) => /natural/i.test(v.name) && /de-DE/i.test(v.lang)) || all.find((v) => /google/i.test(v.name)) || all.find((v) => /de[-_]DE/i.test(v.lang)) || all[0] || null;
  $("#warn").textContent = voice ? "" : "No German voice found yet. Open the course in Chrome or Edge with internet on (use the Start file), then reload the page.";
}
if ("speechSynthesis" in window) { speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); setTimeout(pickVoice, 1500); } else $("#warn").textContent = "This browser can't speak. Please use Chrome or Edge.";
let turn = 0;
const quiet = () => { turn++; if ("speechSynthesis" in window) speechSynthesis.cancel(); };
function say(text, rate = S.rate, pitch = 1) {
  if (!voice) return Promise.resolve();
  return new Promise((ok) => {
    const u = new SpeechSynthesisUtterance(text.replace(/[„“]/g, "").replace(/\(.*?\)/g, ""));
    u.voice = voice; u.lang = "de-DE"; u.rate = rate; u.pitch = pitch;
    const t = setTimeout(ok, 3000 + text.length * 160); u.onend = u.onerror = () => { clearTimeout(t); ok(); }; speechSynthesis.speak(u);
  });
}
async function sayAll(lines, rate) { quiet(); const me = turn; for (const l of lines) { if (me !== turn) return; await say(l.de, rate, l.who === "B" ? 1.15 : 0.9); } }
const sb = (t) => `<button class="say" data-say="${esc(t)}" aria-label="Listen">▶</button>`;
document.addEventListener("click", (e) => { const b = e.target.closest("[data-say]"); if (b) { quiet(); say(b.dataset.say); } });
const speeds = () => `<label>Speed <select id="rate">${[[0.65, "slow"], [0.85, "normal for learners"], [1, "natural"], [1.2, "fast"]].map(([v, n]) => `<option value="${v}" ${v === S.rate ? "selected" : ""}>${n}</option>`).join("")}</select></label>`;
document.addEventListener("change", (e) => { if (e.target.id === "rate") { S.rate = +e.target.value; save(); } });
// ---- microphone: Chrome turns speech into text (through Google)
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null;
function listen(out, target) {
  if (!Rec) { out.textContent = "This browser can't check speech. Say it aloud and compare yourself."; return; }
  if (rec) rec.abort();
  rec = new Rec(); rec.lang = "de-DE"; rec.interimResults = true; out.textContent = "Listening… speak now.";
  rec.onresult = (e) => { const t = [...e.results].map((r) => r[0].transcript).join(" "); const p = match(t, target);
    out.innerHTML = `I heard: <b>${esc(t)}</b>` + (e.results[e.results.length - 1].isFinal ? `<br><span class="${p > 0.6 ? "good" : "mute"}">${p > 0.8 ? "Very clear." : p > 0.6 ? "Understandable. Listen once more and repeat." : "Different from the model. If your own sentence was true and complete, that's fine. Otherwise listen and try again."}</span>` : ""); };
  rec.onerror = (e) => { out.textContent = e.error === "not-allowed" ? "Allow the microphone (icon in the address bar), then try again." : e.error === "network" ? "Speech check needs internet." : "I didn't hear anything. Try again."; };
  rec.start();
}
const norm = (s) => s.toLowerCase().replace(/ß/g, "ss").replace(/[^a-zäöüß0-9 ]/g, " ").replace(/\s+/g, " ").trim();
function match(a, b) { const x = norm(a).split(" "), y = norm(b).split(" "); let n = 0; for (const w of y) { const i = x.indexOf(w); if (i >= 0) { n++; x.splice(i, 1); } } return n / y.length; }
// ---- pages
const upTo = () => { const n = unit(), d = DAYS[n - 1]; return [...learned(n), ...("lesson" in d ? [LESSONS[d.lesson]] : [])]; };
const P = {};
// ---- games
let clock = null; const stopAll = () => { clearInterval(clock); quiet(); if (rec) rec.abort(); };
function playReplies(list) {
  let i = 0, ok = 0; const g = $("#game"), secs = +$("#secs").value; S.secs = secs; save();
  const next = async () => {
    stopAll(); if (i >= list.length) { const m = Coach.level("r", ok, list.length); round("reply", ok, list.length); save(); g.innerHTML = `<div class="card"><p class="big">Done: ${ok} of ${list.length} answered in time.</p><p>${m} </p><div class="row"><button class="main" data-reply>Another round</button></div></div>`; g.onclick = null; const x = $("#secs"); if (x) x.value = S.secs; return; }
    const [q, qe, a, ae] = list[i], me = turn;
    g.innerHTML = `<div class="card stage"><div class="pro"><i style="width:${(100 * i) / list.length}%"></i></div><p class="mute">Question ${i + 1} of ${list.length}</p><div class="ring" id="t">Listen</div><div class="row"><button data-g="again">Hear again</button><button class="main" data-g="show">Show answer</button></div>
      <div id="sol" class="hide"><div class="say-l"><p class="big">${sb(q)}${esc(q)}</p><p class="mute">${esc(qe)}</p></div><div class="say-r"><p class="big">${sb(a)}${esc(a)}</p><p class="mute">${esc(ae)}</p></div><div class="row"><button data-g="mic">Say it to the computer</button><button class="ok" data-g="yes">I answered in time</button><button class="no" data-g="no">Not yet</button></div><p id="mo"></p></div></div>`;
    const show = () => { clearInterval(clock); $("#sol").classList.remove("hide"); $("#t").textContent = ""; };
    const tick = (n) => { $("#t").className = "ring go"; $("#t").textContent = n; };
    const count = () => { let n = secs; tick(n); clearInterval(clock); clock = setInterval(() => { n--; if (!$("#t")) return clearInterval(clock); if (n <= 0) show(); else tick(n); }, 1000); };
    g.onclick = async (e) => { const k = e.target.dataset.g; if (!k) return;
      if (k === "again") { clearInterval(clock); quiet(); const m = turn; $("#t").className = "ring"; $("#t").textContent = "Listen"; await say(q); if (m === turn && $("#t")) count(); }
      else if (k === "show") { quiet(); show(); } else if (k === "mic") { quiet(); listen($("#mo"), a); } else { Coach.note(list[i].k, k === "yes"); save(); if (k === "yes") ok++; else if (list.length < 80) list.push(list[i]); i++; next(); } };
    await say(q); if (me === turn && $("#t") && $("#sol").classList.contains("hide")) count();
  }; next();
}
const today = () => { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); };
function playCards(ls) {
  let q = shuffle(dueCards(ls)).slice(0, 40); const g = $("#game");
  const next = () => {
    if (!q.length) { g.innerHTML = `<div class="card"><p class="big">Finished for now.</p></div>`; g.onclick = null; return; }
    const w = q[0]; g.innerHTML = `<div class="card stage"><p class="mute">${q.length} left in this round</p><p class="big">${esc(w[1])}</p><div class="row"><button class="main" data-c="turn">Turn the card</button></div><div id="sol" class="hide"><p class="big">${sb(w[0])}${esc(w[0])}</p><div class="row"><button class="ok" data-c="1">I knew it</button><button class="no" data-c="0">Not yet</button></div></div></div>`;
    g.onclick = (e) => { const k = e.target.dataset.c; if (!k) return; if (k === "turn") { $("#sol").classList.remove("hide"); quiet(); say(w[0]); return; }
      q.shift(); const b = k === "1" ? Math.min(5, ((S.cards[w[0]] || [0])[0]) + 1) : 0; Coach.note("w" + w[0], k === "1"); S.cards[w[0]] = [b, today() + [0, 1, 2, 4, 8, 16][b]]; if (!b) q.push(w); save(); next(); };
  }; next();
}
