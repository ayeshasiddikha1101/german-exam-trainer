"use strict";
// ---- everyday words with pictures (#things), sentence trainer (#sentences), tips (#tips)
const boxOf = (w) => (S.cards[w.de] || [0])[0], dueW = (w) => { const c = S.cards[w.de]; return !!c && c[1] <= today(); }, artC = (w) => (w.art ? "a-" + w.art : ""), wEn = (w) => esc(w.en), plT = (w) => (w.pl && w.pl !== "-" && w.pl !== "pl" ? "die " + w.pl : "");
const themeOf = (id) => THEMES.find((t) => t.id === id), addDay = () => { const d = Coach.date(); S.sday[d] = (S.sday[d] || 0) + 1; };
const wordEnd = (w, ok) => { const b = ok ? Math.min(5, boxOf(w) + 1) : 0; Coach.note("w" + w.de, ok); S.cards[w.de] = [b, today() + [1, 1, 2, 4, 8, 16][b]]; };
const barT = (a, b) => `<i class="pb"><i style="width:${(100 * a) / b}%"></i></i>`;
P.things = (n, id) => {
  const t = themeOf(id), known = ALLW.filter((w) => boxOf(w) > 0).length, due = ALLW.filter(dueW).length;
  if (!t) return `<div class="xh"><div class="grow"><h1>Wörter</h1></div>${lvSwitch()}</div><p>${ALLW.length} words for A1 and A2. Learn a few every day, and the program brings them back before you forget them.</p>
    <div class="card today"><div class="grow"><p class="big">${known} of ${ALLW.length} words known</p>${barT(known, ALLW.length)}</div><div class="row"><button class="main" data-wt="new">Learn 6 new words</button>${due ? `<button data-wt="due">Repeat ${Math.min(due, 15)} words</button>` : ""}</div></div><div id="game"></div>
    <p class="artk"><b class="a-der">der</b> <b class="a-die">die</b> <b class="a-das">das</b> Each article has its own colour. Remember the word together with its colour.</p>
    <div class="ths">${THEMES.filter((x) => x.lv === LVN()).map((x) => { const k = x.w.filter((w) => boxOf(w) > 0).length; return `<a href="#things/${x.id}"><span class="em" aria-hidden="true">${x.p}</span><b>${esc(x.t)}</b><small>${esc(x.en)}</small><small>${k} of ${x.w.length}</small>${barT(k, x.w.length)}</a>`; }).join("")}</div>`;
  const arts = t.w.filter((w) => w.art && w.pl !== "pl").length;
  return `<p><a href="#things">‹ Alle Themen</a></p><h1>${t.p} ${esc(t.t)}</h1><p>${esc(t.en)}. Tap a picture to hear the word.</p>${id === "this" ? DIES : ""}
    <div class="row"><button class="main" data-wt="new" data-th="${id}">Learn 6 new words</button><button data-wt="pick" data-th="${id}">Find the picture</button>${arts > 3 ? `<button data-wt="art" data-th="${id}">der, die or das?</button>` : ""}<button data-wt="write" data-th="${id}">Write the words</button></div><div id="game"></div>
    ${arts > 3 ? `<div class="row"><button data-sent aria-pressed="false">Hear it in a sentence: Das ist …</button></div>` : ""}<div class="pics">${t.w.map((w, j) => `<button class="pc up ${artC(w)}" data-th1="${id}/${j}"><span class="em" aria-hidden="true">${w.pic}</span><b>${esc(w.de)}</b><small>${wEn(w)}</small>${plT(w) ? `<small class="mute">${esc(plT(w))}</small>` : ""}${boxOf(w) ? `<span class="kn" title="You know this word">✓</span>` : ""}</button>`).join("")}</div>`;
};
// why diese Lampe, dieser Tisch, dieses Buch
const DIES = `<div class="card dies"><p class="big">dieser, diese or dieses?</p><p>The last letter comes from the article. Look at <b>de<u>r</u></b>, <b>di<u>e</u></b>, <b>da<u>s</u></b>:</p><div class="d3">${[["der", "Tisch", "diese", "r", "table"], ["die", "Lampe", "dies", "e", "lamp"], ["das", "Buch", "diese", "s", "book"]].map(([a, n, x, y, p]) => `<div class="a-${a}"><span class="em">${picV(p === "book" ? "📕" : "@" + p)}</span><span>${a} ${n}</span><b>${x}<u>${y}</u> ${n}</b></div>`).join("")}</div><p class="mute">More than one is always <b>diese</b>: diese Tische, diese Lampen, diese Bücher.</p></div>`;
const diesT = (w) => { const m = /^(dieser|diese|dieses) (.+)$/.exec(w.de), a = m && { dieser: "der", diese: "die", dieses: "das" }[m[1]]; return a ? `<p class="mute">${a} ${esc(m[2])} → ${esc(w.de)}</p>` : ""; };
// A round with words. how: new = look, find, article, write; due = article and write; pick, art, write = one kind only
function playWords(how, th) {
  const t = themeOf(th), from = t ? t.w : ALLW, isN = (w) => w.art && w.pl !== "pl", g = $("#game"); let ws;
  if (how === "new") { const start = t ? from : [...THEMES].sort((x, y) => (y.lv === LVN()) - (x.lv === LVN())).find((x) => x.w.some((w) => !S.cards[w.de])); ws = (t ? from : start ? start.w : []).filter((w) => !boxOf(w)).slice(0, 6); }
  else if (how === "due") ws = shuffle(from.filter(dueW)).slice(0, 15);
  else ws = shuffle(from.filter((w) => how !== "art" || isN(w))).sort((a, b) => boxOf(a) - boxOf(b)).slice(0, 12);
  if (!ws.length) { g.innerHTML = `<div class="card"><p class="big">You know all words here. Very good!</p></div>`; return; }
  const kinds = (w) => ({ new: ["pick", ...(isN(w) ? ["art"] : []), "write"], due: [...(isN(w) ? ["art"] : []), "write"] }[how] || [how]);
  let q = how === "new" ? [ws.slice(0, 3), ws.slice(3)].filter((x) => x.length).flatMap((x) => [...x.map((w) => ({ w, k: "look" })), ...["pick", "art", "write"].flatMap((k) => shuffle(x.filter((w) => kinds(w).includes(k)).map((w) => ({ w, k }))))]) : ws.flatMap((w) => kinds(w).map((k) => ({ w, k })));
  const all = q.length, miss = new Set(), left = new Map(ws.map((w) => [w.de, kinds(w).length])), counted = new Set();
  const next = () => {
    if (!q.length) { const ok = ws.length - miss.size; g.innerHTML = `<div class="card stage"><p class="big">${ok} of ${ws.length} without a mistake</p>${miss.size ? `<p>Come back to these tomorrow: <b>${[...miss].map(esc).join(", ")}</b></p>` : ""}<div class="row"><button class="main" data-wt="${how}" data-th="${th || ""}">${how === "new" ? "6 more words" : "Another round"}</button><button data-again>Finish</button></div></div>`; g.onclick = (e) => { if ("again" in e.target.dataset) render(); }; return; }
    const { w, k } = q[0], pic = `<span class="hugep" aria-hidden="true">${w.pic}</span>`; let body;
    if (k === "look") body = `${pic}<p class="big ${artC(w)}">${sb(w.de)}<b>${esc(w.de)}</b></p><p>${wEn(w)}${plT(w) ? `<br><span class="mute">more than one: ${esc(plT(w))}</span>` : ""}</p>${diesT(w)}<p class="mute">Say it aloud two times.</p><div class="row"><button class="main" data-a="ok">Next</button></div>`;
    if (k === "pick") { const o = []; for (const x of [w, ...shuffle((t ? from : THEMES.find((y) => y.w.includes(w)).w))]) if (o.length < 4 && !o.some((y) => y.pic === x.pic || y.en === x.en)) o.push(x); body = `<p class="big ${artC(w)}">${sb(w.de)}${esc(w.de)}</p><div class="pick${window.enOn || o.some((y) => y.ab) ? " en" : ""}">${shuffle(o).map((x) => `<button data-a="${x === w ? 1 : 0}" aria-label="${wEn(x)}">${x.pic}<small>${wEn(x)}</small></button>`).join("")}</div>${o.some((y) => y.ab) ? "" : enB()}`; }
    if (k === "art") body = `${pic}<p class="big"><b>… ${esc(w.n)}</b></p><div class="row">${["der", "die", "das"].map((x) => `<button class="a-${x} ab" data-a="${x === w.art ? 1 : 0}">${x}</button>`).join("")}</div>`;
    if (k === "write") body = `${pic}<p class="big">${wEn(w)}</p><p class="mute">${w.art ? "Write the word with der, die or das." : "Write the German word."}</p><div class="row"><input type="text" id="wi" lang="de" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="German word"><button class="main" data-a="check">Check</button></div>`;
    g.innerHTML = `<div class="card stage"><div class="pro"><i style="width:${(100 * Math.max(0, all - q.length)) / all}%"></i></div>${body}<div id="nx"></div></div>`; const inp = $("#wi"); if (inp) inp.focus({ preventScroll: true }); if (k === "look" || k === "pick") { quiet(); say(w.de); }
    let open = true;
    const done = (ok) => {
      open = false; if (!ok) { miss.add(w.de); q.push({ w, k }); } if (ok) left.set(w.de, left.get(w.de) - 1);
      if ((!ok || left.get(w.de) <= 0) && !counted.has(w.de)) { counted.add(w.de); if (!ok || how === "new" || how === "due" || how === "write") wordEnd(w, ok); else Coach.note("w" + w.de, true); save();   // a word is known only after writing it
      }
      if (k !== "pick") { quiet(); say(w.de); } $("#nx").innerHTML = `<p class="${ok ? "good" : "wrong"}">${ok ? "Richtig" : "→"} <span class="${artC(w)}">${esc(w.de)}</span> <span class="mute">${wEn(w)}</span></p>${diesT(w)}<button class="main" data-a="next">Next</button>`; $("#nx button").focus({ preventScroll: true });
    };
    g.onclick = (e) => { const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a; if (a === "ok" || a === "next") { q.shift(); return next(); } if (!open) return;
      if (a === "check") { const v = $("#wi").value; if (!v.trim()) return; $("#wi").disabled = true; b.remove(); return done(nU(v) === nU(w.de)); } b.classList.add(a === "1" ? "ok" : "no"); if (a !== "1") $('[data-a="1"]', g).classList.add("ok"); done(a === "1"); };
    if (inp) inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); $('[data-a="check"]', g).click(); } };
  };
  next(); g.scrollIntoView({ block: "center" });
}
// ---- sentences
const GOAL = 30, sToday = () => S.sday[Coach.date()] || 0, sN = (lv) => S.sent[lv] || [0, 0], missS = () => Object.entries(S.miss).filter(([, v]) => v);
const colS = (de) => { const w = de.split(" "); return w.map((x, i) => (i === 1 ? `<b class="vb">${esc(x)}</b>` : esc(x))).join(" "); };
const modeB = [["mix", "Mixed practice"], ["tiles", "Tap the words"], ["change", "Change one word"], ["write", "Write"], ["speak", "Speak"]];
P.sentences = (n, id) => {
  if (id === "kit") return kitPage();
  const lv = +id - 1, p = PAT[lv]; if (!p) {
    const now = nextPat(LVN()), m = missS().length, tried = PAT.some((x, i) => sN(i)[0]);
    return `<div class="xh"><div class="grow"><h1>Grammatik und Sätze</h1></div>${lvSwitch()}</div><p>One rule at a time, in simple words. Then you build many sentences with it. There are always new ones.</p>
      <div class="card today"><div class="grow"><p class="big">${sToday()} of ${GOAL} sentences today</p>${barT(Math.min(GOAL, sToday()), GOAL)}</div><div class="row"><button class="main" data-href="#sentences/${now + 1}">Pattern ${now + 1}: ${esc(PAT[now].g)}</button><button data-sp="gt${LVN()}/mix">📝 Grammar test: 20 sentences${S.ex["gt" + LVN()] ? `, best ${S.ex["gt" + LVN()][0]}` : ""}</button>${tried ? `<button data-sp="all/mix">Mix all my patterns</button>` : ""}${m ? `<button data-sp="miss/write">My mistakes (${m})</button>` : ""}</div></div><div id="game"></div>
      <a class="kitl" href="#sentences/kit"><b>🧱 Satzbaukasten</b><span>Choose who, what and when, and see how the German sentence changes.</span></a><a class="kitl life" href="#life"><b>🏙️ Echtes Leben</b><span>The sentences you need at the doctor, at work, in a shop.</span></a>
      <div class="mod m3 pats">${PAT.map((x, i) => { if (LVP(i) !== LVN()) return ""; const [a, ok] = sN(i); return `<a class="les ${ok >= 20 ? "done" : ""}" href="#sentences/${i + 1}"><span class="ln">${i + 1}</span><span class="grow"><b>${esc(x.g)}</b><small>${esc(x.t)}</small>${barT(Math.min(20, ok), 20)}</span><small>${a ? `${ok} right` : ""}</small></a>`; }).join("")}</div>`;
  }
  const ex = [0, 1, 2, 3].map(() => rollS(lv)).filter((x, i, a) => a.findIndex((y) => y.de === x.de) === i);
  return `<p><a href="#sentences">‹ Alle Muster</a></p><h1>${lv + 1}. ${esc(p.g)}</h1><div class="card"><p class="big">${sb(p.t)}${esc(p.t)}</p><h3>In simple words</h3><p>${PINFO[lv].e}</p><p class="tip">${p.r}</p><h3>When do I need it?</h3><p>${PINFO[lv].w}</p>${PINFO[lv].x.map((x) => `<div class="line">${sb(x[0])}<span><b>${esc(x[0])}</b><br><span class="mute small">${esc(x[1])}</span></span></div>`).join("")}<h3>Typical mistake</h3><p><s class="wrong">${esc(PINFO[lv].b[0])}</s><br><span class="good">${esc(PINFO[lv].b[1])}</span></p></div><h2>Practise</h2>
    <div class="row">${modeB.filter(([k]) => k !== "change" || p.v.some((v) => v.l)).map(([k, t], i) => `<button class="${i ? "" : "main"}" data-sp="${lv}/${k}">${t}</button>`).join("")}</div><div id="game"></div>
    <h2>Now about your life</h2><div class="card"><p>Finish the sentences so that they are true for you.</p>${PINFO[lv].o.map((o, i) => `<div class="fld"><input type="text" data-ans="own:${lv}.${i}" value="${esc((S.ans[`own:${lv}.${i}`] || {}).v || "")}" placeholder="${esc(o)} …" aria-label="${esc(o)}" lang="de" autocomplete="off" spellcheck="false"></div>`).join("")}<div class="row"><button class="main" data-own="${lv}">Check</button></div><div id="ownr"></div></div>
    <h2>More examples</h2><div class="card">${ex.map((x) => `<div class="line">${sb(x.de)}<span>${esc(x.de)}<br><span class="mute small">${esc(x.en)}</span></span></div>`).join("")}</div>
    <div class="row">${lv ? `<button data-href="#sentences/${lv}">‹ Pattern ${lv}</button>` : ""}${PAT[lv + 1] ? `<button data-href="#sentences/${lv + 2}">Pattern ${lv + 2}: ${esc(PAT[lv + 1].g)} ›</button>` : ""}</div>`;
};
// A round of ten sentences. list = fixed sentences (mistakes, tips), otherwise new ones from the pattern
function playSent(src, mode, list) {
  const g = $("#game"), tried = PAT.map((x, i) => i).filter((i) => sN(i)[0]), weight = tried.flatMap((i) => Array(sN(i)[1] / sN(i)[0] < 0.7 ? 3 : 1).fill(i)), used = new Set();
  const make = (m) => { let a; for (let i = 0; i < 60; i++) { a = rollS(src === "all" ? pick1(weight.length ? weight : [0, 1, 2]) : +src); if (!used.has(a.de)) break; } used.add(a.de); if (m === "change") { const c = changeS(a); return c ? { ...c, m } : { ...a, m: "tiles" }; } return { ...a, m }; };
  let q = list ? list.map((x) => ({ alt: [], soft: [], ...x, m: x.m || mode })) : (mode === "mix" ? ["tiles", "tiles", "tiles", "change", "change", "change", "write", "write", "write", "write"] : Array(10).fill(mode)).map(make);
  const n = q.length, bad = {}; let ok = 0, done = 0;
  const next = () => {
    stopAll(); if (!q.length) { if (src.startsWith("gt")) { exSave("gt" + src[2], ok, n); save(); } const x = src.startsWith("gt") ? (ok / n >= 0.8 ? "Very good. Your grammar is ready for this level." : ok / n >= 0.6 ? "Passed. Repeat the rules below." : "Not yet. Repeat the rules below, then take the test again.") : src === "echo" ? "" : ok / n >= 0.8 ? "Strong. Try a harder way (write, speak) or the next pattern." : "Do one more round with the same pattern. That is how it gets easy."; g.innerHTML = `<div class="card stage"><p class="big">${ok} of ${n} right the first time</p><p>${x}</p>${Object.keys(bad).length && (src === "all" || src.startsWith("gt")) ? `<h3>Repeat these rules</h3><div class="row">${Object.keys(bad).map((i) => `<button data-href="#sentences/${+i + 1}">${+i + 1}. ${esc(PAT[i].g)}</button>`).join("")}</div>` : ""}<p class="mute">${sToday()} sentences today</p><div class="row">${src === "miss" ? "" : `<button class="main" data-sp="${src}/${mode}">${/^(sit|gt)/.test(src) ? "Another round" : "10 more"}</button>`}<button data-again>Finish</button></div></div>`; g.onclick = (e) => { if ("again" in e.target.dataset) render(); }; return; }
    const it = q[0], words = it.de.replace(/[.?!,]/g, "").split(" "); let box, ask;
    if (it.m === "change") ask = `<p class="mute">Say the same sentence, but change one word.</p><p class="big">${sb(it.from)}${esc(it.from)}</p><p class="big chg">→ ${esc(it.lab)}</p>`;
    else ask = `<p class="mute">${it.hint ? "Answer with the words of the question." : it.m === "speak" ? "Say it aloud in German." : "Say this in German."}</p><p class="big">${it.hint ? sb(it.hint) + esc(it.hint) + "<br>" : ""}<span class="${it.hint ? "mute small" : ""}">${esc(it.en)}</span></p>`;
    if (it.m === "tiles") box = `<div class="slot" id="slot" aria-live="polite"></div><div class="tls">${shuffle(words).map((w) => `<button data-t>${esc(w)}</button>`).join("")}</div><div class="row"><button data-a="undo">Take one back</button><button class="main" data-a="check">Check</button></div>`;
    else if (it.m === "speak") box = `<div class="row"><button data-a="mic">🎤 Speak</button><button class="main" data-a="show">Show the answer</button></div><p id="mo"></p>`;
    else box = `<div class="row"><input type="text" id="si" lang="de" autocomplete="off" spellcheck="false" aria-label="German sentence"><button class="main" data-a="check">Check</button></div>${it.m === "write" && !it.once ? `<button class="lnk" data-a="help">Show me the words</button><p id="hp"></p>` : ""}`;
    g.innerHTML = `<div class="card stage"><div class="pro"><i style="width:${(100 * done) / (done + q.length)}%"></i></div>${ask}${box}<div id="nx"></div></div>`; const inp = $("#si"), picked = []; if (inp) inp.focus({ preventScroll: true }); if (it.hint || it.m === "change") say(it.hint || it.from); let open = true;
    const end = (r, typed) => {
      open = false; done++; if (!it.again) { addDay(); if (r.ok) ok++; if (it.key) Coach.note(it.key, r.ok); if (it.lv !== undefined) { const s = sN(it.lv); S.sent[it.lv] = [s[0] + 1, s[1] + (r.ok ? 1 : 0)]; Coach.note("p" + it.lv, r.ok); if (!r.ok) bad[it.lv] = 1; } if (r.ok) { if (S.miss[it.de]) S.miss[it.de] = 0; } else if (src !== "echo") S.miss[it.de] = { en: it.en, lv: it.lv, alt: it.alt, soft: it.soft }; save(); }
      if (!r.ok && !it.once) q.push({ ...it, again: 1, m: it.m === "speak" ? "speak" : it.m === "change" ? "write" : it.m });
      const show = r.ok ? it.de : r.right || it.de; quiet(); say(show, S.rate);
      $("#nx").innerHTML = `<p class="${r.ok ? "good" : "wrong"}">${r.ok ? r.note || "Richtig" : "→"}</p><p class="big">${sb(show)}${esc(show)}</p>${it.m === "change" ? `<p class="mute">${esc(it.en)}</p>` : ""}${!r.ok && typed ? explain(typed, show).map((x) => `<span class="why">${esc(x)}</span>`).join("") : ""}${!r.ok && it.lv !== undefined ? `<p class="tip small">${PAT[it.lv].r}</p>` : ""}<div class="row"><button class="main" data-a="next">Next</button></div>`; $('#nx [data-a="next"]').focus({ preventScroll: true });
    };
    g.onclick = (e) => {
      const t = e.target.closest("[data-t]"); if (t && open) { picked.push(t); t.disabled = true; $("#slot").textContent = picked.map((x) => x.textContent).join(" "); return; }
      const b = e.target.closest("[data-a]"); if (!b) return; const a = b.dataset.a;
      if (a === "next") { q.shift(); return next(); } if (a === "mic") { quiet(); return listen($("#mo"), it.de); } if (!open) return;
      if (a === "undo") { const x = picked.pop(); if (x) x.disabled = false; $("#slot").textContent = picked.map((y) => y.textContent).join(" "); }
      else if (a === "help") { $("#hp").textContent = shuffle(words.map((w) => w.toLowerCase())).join(" · "); b.remove(); }
      else if (a === "check") { const v = inp ? inp.value : picked.map((x) => x.textContent).join(" "); if (!v.trim()) return; if (inp) inp.disabled = true; $$("[data-t],[data-a=undo],[data-a=check],[data-a=help]", g).forEach((x) => { x.disabled = true; }); end(judgeS(it, v), v); }
      else if (a === "show") { quiet(); say(it.de, S.rate); b.parentNode.outerHTML = `<p class="big">${sb(it.de)}${esc(it.de)}</p><div class="row"><button data-a="mic">🎤 Speak</button><button class="ok" data-a="yes">I said it right</button><button class="no" data-a="no">Not yet</button></div>`; }
      else if (a === "yes" || a === "no") { $(".row", g).remove(); end({ ok: a === "yes" }, ""); }
    };
    if (inp) inp.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); $('[data-a="check"]', g).click(); } };
  };
  next(); g.scrollIntoView({ block: "center" });
}
// ---- Satzbaukasten: choose the parts and see the sentence
const KIT = { s: 0, o: 0, t: 0, k: "n" };
function kitS() {
  const s = SUBJ[KIT.s], o = VO[KIT.o], t = TIME[KIT.t], v = vf(o.v, s), pg = t.prog, x = (c, w) => ({ c, w });
  return { n: [[x("s", cap(s.de)), x("v", v), x("t", t.de), x("o", o.de)], `${cap(enV(s, o.v, pg))} ${o.en} ${t.en}.`], t: [[x("t", cap(t.de)), x("v", v), x("s", s.de), x("o", o.de)], `${cap(t.en)} ${enV(s, o.v, pg)} ${o.en}.`], q: [[x("v", cap(v)), x("s", s.de), x("t", t.de), x("o", o.de)], `${cap(pg ? enQp(s, o.v) : enQ(s, VB[o.v].e[0]))} ${o.en} ${t.en}?`], m: [[x("s", cap(s.de)), x("v", vf("möchten", s)), x("t", t.de), x("o", o.de), x("v", o.v)], `${cap(s.en)} would like to ${VB[o.v].e[0]} ${o.en} ${t.en}.`], w: [[x("q", "Wann"), x("v", v), x("s", s.de), x("o", o.de)], `When ${pg ? enQp(s, o.v) : enQ(s, VB[o.v].e[0])} ${o.en}?`] }[KIT.k];
}
const kitOut = () => { const [w, en] = kitS(), de = w.map((x) => x.w).join(" ") + (/[qw]/.test(KIT.k) ? "?" : "."); return `<div class="kit">${w.map((x) => `<span class="k-${x.c}"><small>${{ s: "who", v: "verb", t: "when", o: "what", q: "question" }[x.c]}</small>${esc(x.w)}</span>`).join("")}</div><p>${sb(de)}<b>${esc(de)}</b><br><span class="mute">${esc(en)}</span></p>`; };
const kitPage = () => { const sel = (k, a, l) => `<label>${l}<select data-kit="${k}">${a.map((x, i) => `<option value="${i}" ${KIT[k] === i ? "selected" : ""}>${esc(x.lab)}</option>`).join("")}</select></label>`; return `<p><a href="#sentences">‹ Alle Muster</a></p><h1>Satzbaukasten</h1><p>Change one part and look where the verb goes. It stays in place 2, only in a yes/no question it comes first.</p><div class="card kitb"><div class="row">${sel("s", SUBJ, "Who ")}${sel("o", VO, "What ")}${sel("t", TIME, "When ")}</div><div class="row">${[["n", "Normal"], ["t", "Time first"], ["q", "Yes/no question"], ["w", "When …?"], ["m", "would like to"]].map(([k, t]) => `<button data-kk="${k}" class="${KIT.k === k ? "on" : ""}">${t}</button>`).join("")}</div><div id="kit">${kitOut()}</div></div><p class="tip">Say each sentence aloud before you press ▶. Then change one part and say it again.</p>`; };
// ---- clicks
$("#v").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.wt) playWords(d.wt, d.th); else if (d.tg) playTip(d.tg);
  else if (d.th1) { const [id, j] = d.th1.split("/"), w = themeOf(id).w[+j], s = document.querySelector("[data-sent].on"); quiet(); say(s && w.art && w.pl !== "pl" ? `Das ist ${w.pl === "-" ? w.art : w.art === "die" ? "eine" : "ein"} ${w.n}.` : w.de); }
  else if ("sent" in d) { b.classList.toggle("on"); b.setAttribute("aria-pressed", b.classList.contains("on")); }
  else if (d.kk) { KIT.k = d.kk; $$("[data-kk]").forEach((x) => x.classList.toggle("on", x === b)); $("#kit").innerHTML = kitOut(); }
  else if (d.sp) { const [src, mode] = d.sp.split("/"); if (src === "miss") playSent(src, mode, missS().slice(-12).map(([de, v]) => ({ de, ...v }))); else if (src === "echo") playTip("echo"); else if (src.startsWith("gt")) playGt(+src[2]); else if (src.startsWith("sit-")) sitPlay(src.slice(4), mode); else playSent(src, mode); }
});
$("#v").addEventListener("change", (e) => { const k = e.target.dataset.kit; if (k) { KIT[k] = +e.target.value; $("#kit").innerHTML = kitOut(); } });
// ä ö ü ß for keyboards without them: shown while a German field is open
const uml = document.createElement("div"); uml.id = "uml"; uml.innerHTML = [..."äöüß"].map((x) => `<button type="button" tabindex="-1">${x}</button>`).join(""); document.body.append(uml);
const isDe = (x) => x && ((x.tagName === "INPUT" && x.type === "text") || x.tagName === "TEXTAREA") && !x.disabled;
document.addEventListener("focusin", (e) => uml.classList.toggle("on", isDe(e.target))); document.addEventListener("focusout", () => setTimeout(() => { if (!isDe(document.activeElement)) uml.classList.remove("on"); }, 50));
uml.addEventListener("mousedown", (e) => e.preventDefault()); uml.addEventListener("click", (e) => { const f = document.activeElement; if (!e.target.closest("button") || !isDe(f)) return; f.setRangeText(e.target.textContent, f.selectionStart, f.selectionEnd, "end"); f.dispatchEvent(new Event("input", { bubbles: true })); });
