"use strict";
// ---- the book: cover and contents, pages of a lesson, pages at the end of a module
const STEP = {
  start: ["Start", 5, "Look at the picture, listen, and guess what this lesson is about."], words: ["Bildlexikon", 15, "The picture dictionary. Tap a picture to hear the word and see what it means."],
  dialogue: ["Hören", 20, "Listen first without text. Then show the text and listen again."], grammar: ["Grammatik", 25, "One rule, then exercises. Tap the words to build a sentence."],
  speak: ["Sprechen", 15, "Repeat the sentences. Then play one role in the dialogue."], reply: ["Antworten", 10, "Hear a question and answer aloud before the time is up."],
  sound: ["Aussprache", 10, "One sound, a few words, one sentence."], read: ["Lesen", 10, "Read the text. Tap any word to hear it and see what it means."], write: ["Schreiben", 15, "Write your own text. The book checks it for typical mistakes."],
  work: ["Übungen", 25, "The workbook part: words, listening, grammar and sentences."], finish: ["Mein Ergebnis", 5, "What can you do now?"],
  mag: ["Magazin", 15, "Something to read, and a small project."], comm: ["Kommunikation", 10, "All important sentences of this module. Cover one side and say the other."], gram: ["Grammatik", 10, "The rules of this module on one page."],
  review: ["Wiederholung", 20, "Mixed exercises and word cards. What you missed comes first."], job: ["Fokus Beruf", 15, "German at work. Listen two times without text."], exam: ["Prüfungstraining", 15, "One part of the A1 exam, with a tip."], test: ["Test", 30, "Listening, grammar, reading, writing, speaking. No help this time."],
};
const LPAGES = ["start", "words", "dialogue", "grammar", "speak", "reply", "sound", "read", "write", "work", "finish"], EPAGES = ["mag", "comm", "gram", "review", "job", "exam", "test", "finish"];
const isEnd = (n) => "end" in DAYS[n - 1], stepsOf = (n) => (isEnd(n) ? EPAGES : LPAGES), pos = (n) => ORDER.indexOf(n), dayOf = (i) => ORDER.find((n) => DAYS[n - 1].lesson === i), isDone = (n) => !!(S.steps[n] || {}).finish;
const label = (n) => (isEnd(n) ? `Modul ${DAYS[n - 1].end + 1}, Modulende` : `Lektion ${LESSONS[DAYS[n - 1].lesson].no}`), titleOf = (n) => (isEnd(n) ? "Magazin, Wiederholung, Test" : LESSONS[DAYS[n - 1].lesson].t);
const nextStep = (n) => stepsOf(n).find((k) => !(S.steps[n] || {})[k]) || stepsOf(n)[0], firstOpen = () => ORDER.find((n) => !isDone(n)) || ORDER[0], unit = () => (ORDER.includes(S.day) ? S.day : (S.day = firstOpen()));
const learned = (n) => ORDER.slice(0, pos(n)).filter((d) => !isEnd(d)).map((d) => LESSONS[DAYS[d - 1].lesson]);
const PAGES = ORDER.flatMap((n) => stepsOf(n).map((k) => [n, k])), pageNo = (n, k) => PAGES.findIndex((x) => x[0] === n && x[1] === k);
const hm = (m) => (m >= 60 ? `${Math.floor(m / 60)} h ${m % 60 ? (m % 60) + " min" : ""}`.trim() : m + " min");
const lastPage = () => { const [n, k] = String(S.last || "").split("/"); return ORDER.includes(+n) && stepsOf(+n).includes(k) ? [+n, k] : [unit(), nextStep(unit())]; };
// Points in the exercises of one lesson
const scoreOf = (i) => { let ok = 0, seen = 0; for (const [k, v] of Object.entries(S.ans)) { const m = /^([xoqfybi])(\d+)(?:\.|$)/.exec(k); if (m && +m[2] === i && v.ok !== undefined) { seen++; if (v.ok) ok++; } } return { ok, seen }; };
const pagesDone = (n) => stepsOf(n).filter((k) => (S.steps[n] || {})[k]).length;
// ---- building blocks
const idOf = (l) => l.id || l.n - 1, dlg = (id) => (id[0] === "w" ? JOB.find((w) => w.id === id) : LESSONS[+id]);
const dia = (l) => `<div class="card dlgc"><div class="row"><button class="main" data-dia="${idOf(l)}">▶ Play</button><button data-stop>Stop</button><button data-flip="txt" aria-pressed="false">Show text</button><button data-flip="eng" aria-pressed="false">Show English</button></div>
  <div class="dlg">${l.D.map((x, j) => `<button class="bub ${x.who}" data-line="${j}" data-id="${idOf(l)}"><span class="av">${x.who === "A" ? "🧑🏻" : "👩🏽"}</span><span class="tx"><span class="de">${esc(x.de)}</span><span class="en">${esc(x.en)}</span></span></button>`).join("")}</div><p class="mute small">Tap a line to hear only that line.</p></div>`;
const quiz = (l) => l.Q.map((q, j) => `<div class="card mc" data-k="q${idOf(l)}.${j}" data-s="q${idOf(l)}.${j}"><p><b>${esc(q[0])}</b></p>${choices(`q${idOf(l)}.${j}`, q.slice(1), q[1])}</div>`).join("");
const rf = (q, key) => `<div class="mc rf" data-k="${key}" data-s="${key}"><p>${esc(q[1])}</p>${choices(key, ["Richtig", "Falsch"], q[0] === "R" ? "Richtig" : "Falsch")}</div>`;
// Build a sentence: tap the words, or type
const orderRow = (x, key) => `<div class="ord" data-order="${esc(x[0])}" data-k="${key}"><p>Say this in German: <b>${esc(x[1])}</b></p><div class="tls">${shuffle(x[0].replace(/[.?!,]/g, "").split(" ")).map((w) => `<button data-tile>${esc(w)}</button>`).join("")}<button data-untile aria-label="Start this sentence again">↺</button></div>${field(key, "German sentence")}<div class="res">${result(key, x[0])}</div></div>`;
const tapText = (t) => `<p class="read">${esc(t).split(/(\s+)/).map((w) => (/\S/.test(w) ? `<span class="tw" data-tw>${w}</span>` : w)).join("")}</p><p class="gl" id="gl">Tap a word to hear it and see what it means.</p><div class="row"><button data-say="${esc(t)}">▶ Listen to the whole text</button></div>`;
const GLOSS = {}; LESSONS.forEach((l) => l.W.forEach((w) => { GLOSS[w[0].replace(/ \(.*/, "").replace(/^(der|die|das) /, "").toLowerCase()] = [w[0].replace(/ \(.*/, ""), w[1]]; }));
VERBS.forEach((v) => { for (const f of [v[0], v[2].split(" ")[0], v[3].split(" ").pop()]) GLOSS[f.toLowerCase()] = GLOSS[f.toLowerCase()] || [v[0], v[1]]; });
const OWN = Object.fromEntries(GL.split("|").map((x) => x.split("=")));
const lookUp = (w) => { const k = w.toLowerCase(); return (OWN[k] && [w, OWN[k]]) || GLOSS[k] || GLOSS[k.replace(/(en|e|n|s|er|es)$/, "")] || GLOSS[k.replace(/(e|t|st|en)$/, "") + "en"] || null; };
const smile = (key, text) => `<div class="can"><span>${esc(text)}</span><span class="row">${["😕", "🙂", "😃"].map((x, j) => `<button data-can="${key}/${j}" class="${S.can[key] === j ? "on" : ""}" aria-label="${["Not yet", "Quite well", "Very well"][j]}">${x}</button>`).join("")}</span></div>`;
const listenGap = (l) => l.D.slice(0, 6).map((d, j) => { const w = d.de.match(/[A-Za-zÄÖÜäöüß]+/g).sort((a, b) => b.length - a.length)[0]; return { k: `y${l.n - 1}.g${j}`, x: [d.de.replace(w, "___"), w], de: d.de }; });
// Test of a module: always the same questions, two of each kind for each lesson
const fix = (a, s) => a.map((x, i) => [((i + 1) * 7 + s * 5) % 11, i, x]).sort((p, q) => p[0] - q[0] || p[1] - q[1]).map((x) => x[2]);
function testOf(m) {
  const ls = MODS[m].ls.map((i) => LESSONS[i]), k = (p, j) => `T${m}.${p}${j}`, out = { h: [], g: [], l: [], w: [], s: [] };
  ls.forEach((l, a) => {
    [2, 4].forEach((e, b) => { const j = a * 2 + b; out.h.push({ k: k("h", j), de: l.E[e][0], r: l.E[e][1], o: fix([l.E[e][1], l.E[(e + 1) % 6][1], l.E[(e + 3) % 6][1]], j) }); });
    [1, 4].forEach((e, b) => out.g.push({ k: k("g", a * 2 + b), x: l.X[e], r: l.X[e][1] }));
    [1, 3].forEach((e, b) => { const j = a * 2 + b; out.l.push({ k: k("l", j), q: l.R[e][0], r: l.R[e][2], o: fix([...new Set([l.R[e][2], l.R[(e + 1) % 6][2], l.R[(e + 3) % 6][2]])], j + 1) }); });
    out.w.push({ k: k("w", a), q: l.E[0][1], r: l.E[0][0] }); out.s.push({ k: k("s", a), q: l.R[5][0], a: l.R[5][2], r: "Yes" });
  }); return out;
}
const testAll = (m) => Object.values(testOf(m)).flat();
// Which sentence pattern fits which lesson
const PATOF = { 1: 5, 2: 5, 3: 16, 4: 1, 5: 4, 6: 7, 7: 12, 8: 8, "9A": 11, "9B": 7, 10: 13, 11: 13, 12: 17, 13: 16, 14: 14, 15: 11, 16: 15, 17: 12, 18: 12, 19: 13, 20: 17, 21: 12, 22: 3, 23: 18, 24: 19 };
// ---- pages
const h2 = (t, s) => `<h2>${t}</h2>${s ? `<p class="mute">${s}</p>` : ""}`;
const PG = {
  start(n, l, i) {
    const others = LESSONS.slice(24).filter((x) => x !== l), o = [l.dt, others[(i * 3) % others.length].dt, others[(i * 3 + 7) % others.length].dt];
    return `<div class="open"><span class="nr">${l.no}</span><div class="sc" aria-hidden="true">${SCENE[i]}</div><h1>${esc(l.t)}</h1><p>${esc(l.goal)}</p></div>
      ${h2("Was passiert hier?", "Listen to the first two lines. Which situation is it?")}<div class="card mc" data-k="i${i}" data-s="i${i}"><button class="main" data-first="${i}">▶ Listen</button>${choices("i" + i, o, l.dt)}</div>
      ${h2("In dieser Lektion")}<div class="card toc">${real(n).filter((s) => s.b && s.k !== "start").map((s) => `<a href="#page/${n}/${s.k}"><b>${s.t}</b><span>${esc(fWhat(n, s))}</span></a>`).join("")}</div>
      <p class="mute small">Do you also use your Momente A1 book? Lektion ${l.no.replace(/[AB]/, "")} there has the same topic area.</p>`;
  },
  words(n, l, i) {
    return `<div class="pics">${l.W.map((w, j) => `<button class="pc" data-pic="${i}/${j}"><span class="em" aria-hidden="true">${PIC[i][j]}</span><b>${esc(w[0])}</b><small>${esc(w[1])}</small></button>`).join("")}</div>
      ${h2("Spiel", "Learn the words with a game.")}<div class="row"><button class="main" data-pics="${i}">Find the picture</button><button data-memory="${i}">Memory</button><button data-allwords="${i}">Play all words</button><button data-stop>Stop</button></div><div id="game"></div>`;
  },
  dialogue(n, l) { return `<h2>${esc(l.dt)}</h2><div class="row">${speeds()}</div>${dia(l)}${h2("Was verstehst du?")}${quiz(l)}`; },
  grammar(n, l, i) {
    return `<div class="card">${l.G}</div><p class="tip"><b>Tip:</b> ${l.tip}</p>${h2("Merkzettel", "Copy this into your notebook.")}<div class="card merk">${l.N.map((x) => `<div>${esc(x)}</div>`).join("")}</div>
      ${h2("Ergänze", "Fill the gaps.")}<div class="card">${l.X.map((x, j) => gapRow(x, `x${i}.${j}`)).join("")}${checkBtn}</div>${h2("Baue Sätze", "Tap the words in the right order, or type.")}<div class="card">${l.O.map((x, j) => orderRow(x, `o${i}.${j}`)).join("")}${checkBtn}</div><p><a href="#sentences/${PATOF[l.no]}">More practice: ${esc(PAT[PATOF[l.no] - 1].g)}</a></p>`;
  },
  speak(n, l, i) {
    return `${h2("Hör zu und sprich nach")}<div class="card">${l.E.map((x, k) => `<div class="line">${sb(x[0])}<span class="grow">${esc(x[0])}<br><span class="mute small">${esc(x[1])}</span><br><span class="small" id="m${k}"></span></span><button data-mic="${esc(x[0])}" data-out="m${k}">🎤 Speak</button></div>`).join("")}</div>
      ${h2("Rollenspiel", "The book plays person A. You are person B.")}<div id="game"><button class="main" data-role="${i}">Start the role play</button></div>`;
  },
  reply() { return `<div class="row">${secsPick()}${speeds()}</div><div id="game"><div class="card stage"><p class="big">Answer something, even one word.</p><div class="row"><button class="main" data-reply>Start</button></div></div></div>`; },
  sound(n, l, i) { const so = SOUND[i]; return `<div class="card"><p class="big">${esc(so.t)}</p><p>${esc(so.how)}</p></div><div class="card">${so.w.map((x, k) => `<div class="line">${sb(x)}<span class="grow">${esc(x)}<br><span class="small" id="z${k}"></span></span><button data-mic="${esc(x)}" data-out="z${k}">🎤 Speak</button></div>`).join("")}</div><p><a href="#sounds">Alphabet and all sounds</a></p>`; },
  read(n, l, i) { return `<div class="card">${tapText(l.text)}</div>${h2("Richtig oder falsch?")}<div class="card">${l.F.map((q, j) => rf(q, `f${i}.${j}`)).join("")}</div>`; },
  write(n, l, i) { return writeBox("u" + i, l.write, l.model, /e-mail|message|landlord|invitation/i.test(l.write)); },
  work(n, l, i) {
    const w = wbOf(i); let no = 0; const head = (t, x) => h2(`${++no}. ${t}`, x), part = (rows) => `<div class="card">${rows}${checkBtn}</div>`;
    return `${w.art.length > 1 ? head("Der, die oder das?", "Choose the article.") + `<div class="card">${w.art.map((x) => `<div class="mc art" data-k="${x.k}" data-s="${x.k}"><b>${esc(x.de)}</b>${choices(x.k, ["der", "die", "das"], x.r)}</div>`).join("")}</div>` : ""}
      ${head("Wörter", "Write the German word. Nouns with article.")}${part(w.word.map(lineRow).join(""))}
      ${head("Hören", "Listen and write the missing word.")}${part(listenGap(l).map((x) => gapRow(x.x, x.k).replace(/^(<div [^>]*>)/, (a) => a + sb(x.de))).join(""))}
      ${head("Grammatik", "Fill the gaps.")}${part(w.gap.map((x) => gapRow(x.x, x.k)).join(""))}
      ${head("Finde den Fehler", "Each line has one mistake. Write it correctly.")}${part(w.fix.map(lineRow).join(""))}
      ${head("Satzbau", "Put the verb in the right form and place. Keep the order of the other words, unless a start is given.")}${part(w.build.map(lineRow).join(""))}
      ${head("Diktat", "Listen and write the whole sentence.")}${part(l.E.slice(0, 3).map((x, j) => `<div class="dic" data-order="${esc(x[0])}" data-k="y${i}.d${j}">${sb(x[0])}${field(`y${i}.d${j}`, "The sentence you hear")}<div class="res">${result(`y${i}.d${j}`, x[0])}</div></div>`).join(""))}`;
  },
  finish(n, l, i) {
    if (!l) { const M = MODS[DAYS[n - 1].end], t = S.tests["m" + M.m]; return `<div class="card">${M.ls.map((x) => smile(`${n}.${x}`, LESSONS[x].goal)).join("")}</div>${t ? `<p class="tip">Your test: <b>${t.ok} of ${t.max}</b>. ${t.ok / t.max >= 0.7 ? "Good. Go on with the next module." : "Do your weakest lesson again before you go on."}</p>` : `<p class="tip"><a href="#page/${n}/test">Take the test</a> of this module first.</p>`}${M.m === 3 ? `<p class="tip">You finished A1.1. Now take <a href="#mock">mock test 1</a>.</p>` : M.m === 7 ? `<p class="tip">You finished the book. Take <a href="#mock">mock test 2</a>: from 60 points you pass.</p>` : ""}`; }
    const s = scoreOf(i);
    return `<div class="card"><p class="big">${s.seen ? `${s.ok} of ${s.seen} answers right` : "No exercises done yet"}</p>${s.seen ? `<div class="pro"><i style="width:${(100 * s.ok) / s.seen}%"></i></div>` : ""}${smile(n + ".a", l.goal)}${smile(n + ".b", "I understand the dialogue without the text.")}${smile(n + ".c", "I can answer the questions of this lesson aloud.")}</div>
      ${h2("Projekt", "A small task away from the screen.")}<div class="card"><p>${esc(PROJECT[i])}</p></div>`;
  },
  mag(n, M) { const g = MAG[M.m]; return `<div class="open small"><div class="sc" aria-hidden="true">${g.p}</div><h1>${esc(g.t)}</h1></div><div class="card">${tapText(g.x)}</div>${h2("Richtig oder falsch?")}<div class="card">${g.q.map((q, j) => rf(q, `m${M.m}.${j}`)).join("")}</div>${h2("Projekt")}<div class="card"><p>${esc(g.pr)}</p></div>`; },
  comm(n, M) { return `<div class="row"><button data-cover="de">Cover German</button><button data-cover="en">Cover English</button></div>${M.ls.map((i) => `${h2(`${LESSONS[i].no}. ${esc(LESSONS[i].t)}`)}<div class="card cov">${LESSONS[i].E.map((x) => `<div class="line">${sb(x[0])}<span class="cde">${esc(x[0])}</span><span class="cen mute">${esc(x[1])}</span></div>`).join("")}</div>`).join("")}`; },
  gram(n, M) { return `${MODGRAM[M.m].map((g) => gramCard(GRAM[g], true)).join("")}${h2("Merkzettel")}${M.ls.map((i) => `<div class="card merk"><b>${LESSONS[i].no}. ${esc(LESSONS[i].t)}</b>${LESSONS[i].N.map((x) => `<div>${esc(x)}</div>`).join("")}</div>`).join("")}<p><a href="#grammar">All A1 grammar</a>, <a href="#verbs">verb table</a></p>`; },
  review(n, M) {
    const all = M.ls.flatMap((i) => [...LESSONS[i].X.map((x, j) => ({ x, k: `x${i}.${j}`, f: gapRow })), ...LESSONS[i].O.map((x, j) => ({ x, k: `o${i}.${j}`, f: orderRow }))]);
    if (!S.rev[n]) S.rev[n] = Coach.pick(all, 12).sort((a, b) => (a.f === orderRow) - (b.f === orderRow)).map((x) => x.k);
    return `<div class="card">${S.rev[n].map((k) => all.find((x) => x.k === k)).filter(Boolean).map((y) => y.f(y.x, `g${n}.${y.k}`)).join("")}${checkBtn}</div><button data-newmix="${n}">Give me new exercises</button>${h2("Wortkarten", "Say the German word aloud, then turn the card.")}<div id="game" data-auto="cards"></div>`;
  },
  job(n, M) { const w = JOB[M.m]; return `<h2>${esc(w.dt)}</h2><div class="row">${speeds()}</div>${dia(w)}${h2("Was verstehst du?")}${quiz(w)}${h2("Sätze für die Arbeit")}<div class="card">${w.P.map((x) => `<div class="line">${sb(x[0])}<span>${esc(x[0])}<br><span class="mute small">${esc(x[1])}</span></span></div>`).join("")}</div>`; },
  exam(n, M) {
    const x = EXAM[M.m];
    return `<p class="big">${esc(x.part)}: ${esc(x.t)}</p><p class="tip"><b>Tip:</b> ${esc(x.tip)}</p>${x.x ? `<div class="card"><p class="pre letter">${esc(x.x)}</p></div>` : ""}
      ${(x.q || []).map((q, j) => { const au = q.length === 5 ? q[4] : q.length === 4 && /^(Richtig|Falsch)$/.test(q[1]) ? q[3] : null, o = q.slice(1, q.length === 5 ? 4 : 3), key = (au ? "e" : "fe") + M.m + "." + j; return `<div class="card mc" data-k="${key}" data-s="${key}"><p><b>${j + 1}. ${esc(q[0])}</b></p>${au ? `<button class="main" data-say="${esc(au)}">▶ Listen</button>` : ""}${choices(key, o, q[1])}</div>`; }).join("")}
      ${(x.c || []).map((c, j) => `<div class="card"><p class="big">${esc(c[0])}</p><div class="row"><button data-mic="${esc(c[1])}" data-out="e${j}">🎤 Speak</button></div><p id="e${j}"></p><details><summary>Example</summary><p>${sb(c[1])}${esc(c[1])}</p></details></div>`).join("")}
      ${x.w ? writeBox("e" + M.m, x.w, x.m, true) : ""}<p><a href="#mock">Complete mock tests</a></p>`;
  },
  test(n, M) {
    const T = testOf(M.m), t = S.tests["m" + M.m], d = !!t && !t.open, v = (k) => (S.ans[k] || {}).v || "", ok = (x) => norm(v(x.k)) === norm(x.r);
    const rad = (x) => `<div class="opts">${x.o.map((o) => `<label class="${d ? (o === x.r ? "ok" : v(x.k) === o ? "no" : "") : ""}"><input type="radio" name="${x.k}" value="${esc(o)}" data-ans="${x.k}" ${v(x.k) === o ? "checked" : ""} ${d ? "disabled" : ""}><span>${esc(o)}</span></label>`).join("")}</div>`;
    const inp = (x) => field(x.k, "Your answer").replace("<input", d ? "<input disabled" : "<input"), res = (x) => (d ? `<div class="res">${ok(x) ? `<span class="good">Richtig</span>` : `<span class="wrong">→ ${esc(x.r)}</span>`}</div>` : "");
    return `${d ? `<div class="card"><p class="big">${t.ok} of ${t.max} points</p><p>${t.ok / t.max >= 0.7 ? "Very good. You can go on." : "Look at the red answers and do your weakest lesson again."}</p><button data-retest="${M.m}">Take the test again</button></div>` : ""}
      ${h2("1. Hören", "What does the sentence mean?")}${T.h.map((x) => `<div class="card"><button class="main" data-say="${esc(x.de)}">▶ Listen</button>${rad(x)}</div>`).join("")}
      ${h2("2. Grammatik", "Fill the gaps.")}<div class="card">${T.g.map((x) => { const [a, b] = x.x[0].split("___"); return `<div class="row gap">${esc(a)}${inp(x)}${esc(b)}${res(x)}</div>`; }).join("")}</div>
      ${h2("3. Lesen", "Which answer fits?")}${T.l.map((x) => `<div class="card"><p><b>${esc(x.q)}</b></p>${rad(x)}</div>`).join("")}
      ${h2("4. Schreiben", "Write it in German.")}<div class="card">${T.w.map((x) => `<div class="dic"><p><b>${esc(x.q)}</b></p>${inp(x)}${res(x)}</div>`).join("")}</div>
      ${h2("5. Sprechen", "Listen, answer aloud, and be honest with yourself.")}${T.s.map((x) => `<div class="card"><button class="main" data-say="${esc(x.q)}">▶ Listen</button><div class="opts">${[["Yes", "I answered in German"], ["No", "Not yet"]].map(([a, b]) => `<label><input type="radio" name="${x.k}" value="${a}" data-ans="${x.k}" ${v(x.k) === a ? "checked" : ""} ${d ? "disabled" : ""}><span>${b}</span></label>`).join("")}</div>${d ? `<p class="mute">${esc(x.q)} ${esc(x.a)}</p>` : ""}</div>`).join("")}
      ${d ? "" : `<button class="main" data-test="${M.m}">Hand in the test</button>`}`;
  },
};
Object.assign(P, {
  book() {
    const words = new Set([...LESSONS.flatMap((l) => l.W.map((w) => w[0])), ...ALLW.map((w) => w.de)]), known = [...words].filter((w) => (S.cards[w] || [0])[0] > 0).length, open = DAYS[unit() - 1].mod;
    return `${fileOk === false ? `<div class="card wrong">Your progress is saved in this browser, but not in the file. Please close the black window and open Start German Course again.</div>` : ""}
      <div class="xh"><div class="grow"><h1>Mein Weg</h1></div>${lvSwitch()}</div><p>One topic a day, in this order. Each day has the same steps, so you always know what comes next.</p>
      <div class="card today"><div class="grow"><p class="big">${fUnits(LVN()).filter(fEnd).length} of ${fUnits(LVN()).length} days done</p>${barT(fUnits(LVN()).filter(fEnd).length, fUnits(LVN()).length)}<p class="mute">${known} of ${words.size} words, ${hm(Math.round(Coach.hours() * 60))} studied</p></div><div class="row"><button class="main" data-href="#today">Heute</button></div></div>
      ${LVN() === 2 ? way2() : ["A1.1", "A1.2"].map((lv) => `<h2>${lv}</h2>${MODS.filter((M) => M.lv === lv).map((M) => { const us = [...M.ls.map(dayOf), M.n], c = us.filter(isDone).length;
        return `<details class="mod m${M.m}" ${M.m === open ? "open" : ""}><summary><span class="mn">${M.m + 1}</span><span class="grow"><b>${M.t}</b><small>${M.ls.map((i) => LESSONS[i].no).join(", ").replace("9A, 9B", "9")}</small></span><span>${c}/${us.length}</span></summary>${us.map((u) => { const e = isEnd(u), pd = real(u).filter((x) => fDone(u, x)).length, t = e ? S.tests["m" + M.m] : null; return `<a class="les ${isDone(u) ? "done" : ""}" href="${fHref(u, fNow(u) || real(u)[0])}"><span class="ln">${e ? "★" : LESSONS[DAYS[u - 1].lesson].no}</span><span class="grow"><b>${e ? "Modulende" : esc(titleOf(u))}</b><small>${e ? "Magazin, Wiederholung, Fokus Beruf, Prüfungstraining, Test" + (t ? `: ${t.ok} of ${t.max}` : "") : esc(LESSONS[DAYS[u - 1].lesson].goal)}</small><i class="pb"><i style="width:${(100 * pd) / real(u).length}%"></i></i></span><span class="sm" aria-hidden="true">${e ? MAG[M.m].p.split(" ")[0] : SCENE[DAYS[u - 1].lesson].split(" ")[0]}</span></a>`; }).join("")}</details>`; }).join("")}`).join("")}
      <h2>Anhang</h2><div class="files"><a href="#grammar">Grammatik<span>All A1 rules in tables</span></a><a href="#verbs">Verben<span>${VERBS.length} verbs with special forms</span></a><a href="#wordlist">Wortliste<span>All words with pictures</span></a><a href="#sounds">Alphabet und Laute<span>Letters and sounds</span></a><a href="#mock">Modelltests<span>Two complete A1 practice tests</span></a><a href="#notes">Notizen und Lesezeichen<span>What you marked and wrote</span></a></div>
      <h2>Drucken</h2><div class="files">${[["A1.1-Coursebook", "Lessons 1 to 12"], ["A1.1-Workbook", "Exercises, tests, answers"], ["A1.2-Coursebook", "Lessons 13 to 24"], ["A1.2-Workbook", "Exercises, tests, answers"], ["A1-Grammar-and-Words", "Tables and word list"]].map((x) => `<a href="${x[0]}.pdf" target="_blank">${x[0].replace(/-/g, " ")}<span>${x[1]}</span></a>`).join("")}</div>`;
  },
  page(n, k) {
    const d = DAYS[n - 1], no = pageNo(n, k), id = `${n}/${k}`, e = isEnd(n), note = S.notes[id] || "";
    return `${dayHead(n, k, `<span class="tools"><button data-mark="${id}" class="${S.marks[id] ? "on" : ""}" aria-label="Bookmark this page" aria-pressed="${!!S.marks[id]}">🔖</button><button data-note="${id}" class="${note ? "on" : ""}" aria-label="My note on this page">📝</button></span>`)}
      <article class="sheet m${d.mod}"><div class="nt ${note ? "" : "hide"}"><textarea rows="3" data-notes="${id}" placeholder="My note" aria-label="My note">${esc(note)}</textarea></div>
      ${k === "start" || k === "mag" ? "" : `<h1>${k === "finish" && e ? "Das kann ich jetzt" : STEP[k][0]}</h1><p class="mute">${STEP[k][2]}</p>`}
      ${e ? PG[k](n, k === "finish" ? null : MODS[d.end]) : PG[k](n, LESSONS[d.lesson], d.lesson)}<p class="pn">${no + 1}</p></article>
      ${dayFoot(n, k, `data-next="${id}"`)}`;
  },
  notes() {
    const has = PAGES.map(([n, k]) => [n, k, `${n}/${k}`]).filter((x) => S.marks[x[2]] || S.notes[x[2]]);
    return `<h1>Notizen und Lesezeichen</h1>${has.length ? has.map(([n, k, id]) => `<div class="card"><a href="#page/${n}/${k}"><b>${S.marks[id] ? "🔖 " : ""}${label(n)}, ${STEP[k][0]}</b></a>${S.notes[id] ? `<p class="pre">${esc(S.notes[id])}</p>` : ""}</div>`).join("") : `<p>Nothing here yet. On each page you can press 🔖 to mark it and 📝 to write a note.</p>`}`;
  },
  practice() {
    return `<h1>Üben</h1><p>Extra practice, any time.</p><div class="files">${[["cards", "Wortkarten", "Cards that come back when you forget"], ["reply", "Schnell antworten", "Questions from all lessons you did"], ["weak", "Meine Fehler", "Sentences you missed"], ["writing", "Meine Texte", "Write something and check it"], ["notes", "Notizen und Lesezeichen", "What you marked"], ["grammar", "Grammatik", "Look it up"], ["verbs", "Verben", "Learn five a day"], ["wordlist", "Wortliste", "All words with pictures"]].map((x) => `<a href="#${x[0]}">${x[1]}<span>${x[2]}</span></a>`).join("")}</div>`;
  },
  weak() {
    const weak = LESSONS.flatMap((l) => l.R).filter((r) => Coach.weakItem(r.k)), ex = LESSONS.flatMap((l, i) => [...l.X.map((x, j) => ({ x, k: `x${i}.${j}`, f: gapRow })), ...l.O.map((x, j) => ({ x, k: `o${i}.${j}`, f: orderRow }))]).filter((y) => Coach.weakItem(y.k)).slice(0, 15);
    return `<h1>Meine Fehler</h1><p>What you missed. Right on another day, and it leaves this list.</p>${weak.length + ex.length ? "" : `<div class="card"><p>Nothing here. Well done!</p></div>`}${ex.length ? `<div class="card">${ex.map((y) => `<div class="line"><span class="grow">${esc(y.x[0].replace("___", "…"))}</span><b class="good">${esc(y.f === gapRow ? y.x[1] : "")}</b></div>`).join("")}</div>` : ""}${weak.length ? `<h2>Answers</h2><div class="card">${weak.slice(0, 20).map((r) => `<div class="line">${sb(r[0])}<span>${esc(r[0])}<br><b>${esc(r[2])}</b></span></div>`).join("")}</div>` : ""}`;
  },
  reply() { return `<h1>Schnell antworten</h1><p>You hear a question once. Answer aloud before the time is up.</p>${PG.reply()}`; },
  cards() { const q = dueCards(upTo()); return `<h1>Wortkarten</h1><p>${q.length} cards are ready. Say the German word aloud before you turn the card.</p><div id="game" data-auto="cards"></div>`; },
  sounds() {
    return `<h1>Alphabet und Laute</h1><p>Press a letter to hear it.</p><div class="card abc">${[..."ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜ"].map((x) => `<button data-say="${x}">${x}</button>`).join("")}<button data-say="Eszett">ß</button></div>
      <h2>Different from English</h2><div class="card">${RULES.map((r) => `<div class="line">${sb(r[2])}<span><b>${r[0]}</b> = ${r[1]}<br><span class="mute">${r[2]}</span></span></div>`).join("")}</div>`;
  },
  progress() {
    const a = Coach.stats(Date.now() - 7 * 864e5), pc = (x) => (x.n ? Math.round(x.p * 100) + "%" : "–"), days = [...new Set([...Object.keys(S.mins), ...Object.keys(S.screen)])].sort().reverse().slice(0, 14);
    return `<h1>Mein Fortschritt</h1><h2>Skills, last 7 days</h2><div class="card"><table><tr><th>Skill</th><th>Right</th><th>Answers</th></tr>${Object.entries(Coach.SKILLS).map(([k, v]) => `<tr><td>${v[0]}</td><td><b>${pc(a[k])}</b></td><td>${a[k].n}</td></tr>`).join("")}</table></div>
      <h2>Lessons</h2><div class="card"><table><tr><th>Lesson</th><th>Pages</th><th>Right</th></tr>${ORDER.filter((n) => pagesDone(n) || (!isEnd(n) && scoreOf(DAYS[n - 1].lesson).seen)).map((n) => { const s = isEnd(n) ? S.tests["m" + DAYS[n - 1].end] : scoreOf(DAYS[n - 1].lesson); return `<tr><td><a href="#page/${n}/${nextStep(n)}">${label(n)}: ${esc(titleOf(n))}</a></td><td>${pagesDone(n)}/${stepsOf(n).length}</td><td>${s && (s.seen || s.max) ? `${s.ok} of ${s.seen || s.max}` : "–"}</td></tr>`; }).join("") || `<tr><td colspan="3" class="mute">Open the first lesson and this table starts to fill.</td></tr>`}</table></div>
      ${KEYS.some((k) => Object.values(S.mock).some((m) => k in m.done)) ? `<h2>Mock tests</h2><div class="card">${Object.keys(S.mock).filter((n) => Object.keys(S.mock[n].done).length).map((n) => { const s = mockScore(n); return `<p><a href="#mock">Test ${n}</a>: ${s.all ? `<b>${s.sum} of 100</b>` : "not finished"}</p>`; }).join("")}</div>` : ""}
      <h2>Study days</h2><div class="card"><table><tr><th>Date</th><th>Time in the book</th></tr>${days.map((d) => `<tr><td>${d.split("-").reverse().join(".")}</td><td>${hm(Math.round(Coach.dayMin(d)))}</td></tr>`).join("")}</table></div><p class="mute">${fileOk === false ? "Not saved to the file right now, only in this browser. Close the black window and open Start German Course again." : "Everything is saved on this PC."}</p>`;
  },
  help() {
    return `<h1>So geht es</h1><div class="card"><p><b>1. Open Heute.</b> Press the big button. It always knows your next step.</p><p><b>2. Do the step.</b> Some steps show a goal, for example 12 words. When the goal is green, go on.</p><p><b>3. Press the black button</b> at the bottom. It takes you to the next step, and tells you when to take a break.</p><p><b>You can stop at any time.</b> Tomorrow you go on at the same place.</p><p><b>Every day has the same order:</b> ${Object.values(PH).map((x) => x[1]).join(", ")}. All steps of one day are about one topic.</p><p><b>After every module</b> comes a day to repeat everything, with a test.</p><p><b>Mein Weg</b> shows all days. <b>Frei üben</b> is for extra time, for example one skill before the exam.</p></div>
      <h2>Talk to someone</h2><div class="card"><p>Open the Claude app on your phone, start voice mode, and paste this first:</p><button data-prompt>Copy the talk partner text</button></div>
      <h2>Privacy</h2><p>Your progress stays on this PC. Your voice is never saved. When you use <b>Speak</b>, Chrome sends your voice to Google to turn it into text, and the online voice receives the sentences of the book. Don't say private data there.</p><p><button data-reset>Delete my progress</button></p>`;
  },
});
const partnerText = () => { const l = upTo().slice(-1)[0]; return `You are my patient German conversation teacher. I am at level A1 and understanding spoken German is my weak point. Speak only German, short sentences, one question at a time, then wait. Topic today: "${l.t}". If I say "Wie bitte?", repeat in simpler words. If I am silent, give me the first two words of an answer. After 10 questions, switch to English: tell me my 3 most important mistakes with the correct sentence, and let me repeat each one aloud.`; };
// ---- games with pictures
function learnCard(w, ok) { Coach.note("w" + w[0], ok); const c = S.cards[w[0]]; if (!ok) S.cards[w[0]] = [0, today() + 1]; else if (!c || !c[0]) S.cards[w[0]] = [1, today() + 1]; }
function playPics(i) {
  const l = LESSONS[i], all = l.W.map((w, j) => ({ w, p: PIC[i][j] })); let q = shuffle(all), miss = 0; const seen = new Set(), g = $("#game");
  const next = () => {
    if (!q.length) { round("words", all.length - miss, all.length); save(); g.innerHTML = `<div class="card stage"><p class="big">${all.length - miss} of ${all.length} right the first time.</p><div class="row"><button data-pics="${i}">Another round</button></div></div>`; g.onclick = null; return; }
    const x = q[0], o4 = shuffle([x, ...shuffle(all.filter((y) => y !== x)).slice(0, 3)]), ab = o4.some((o) => !/^(der|die|das) /.test(o.w[0])); g.innerHTML = `<div class="card stage"><div class="pro"><i style="width:${(100 * (all.length - Math.min(q.length, all.length))) / all.length}%"></i></div><p class="big">${sb(x.w[0])}${esc(x.w[0])}</p><div class="pick${ab || window.enOn ? " en" : ""}">${o4.map((o) => `<button data-w="${o === x ? 1 : 0}" aria-label="${esc(o.w[1])}">${o.p}<small>${esc(o.w[1])}</small></button>`).join("")}</div>${ab ? "" : enB()}<p class="hide" id="nx">${esc(x.w[1])}<br><button class="main" data-w="n">Next</button></p></div>`;
    g.onclick = (e) => { const b = e.target.closest("[data-w]"); if (!b) return; const k = b.dataset.w; if (k === "n") { q.shift(); return next(); } if (!$("#nx").classList.contains("hide")) return;
      const ok = k === "1"; b.classList.add(ok ? "ok" : "no"); if (!ok) { $('[data-w="1"]', g).classList.add("ok"); q.push(x); } if (!seen.has(x)) { seen.add(x); if (!ok) miss++; learnCard(x.w, ok); save(); } $("#nx").classList.remove("hide"); };
    quiet(); say(x.w[0]);
  }; next(); g.scrollIntoView({ block: "center" });
}
function playMemory(i) {
  const g = $("#game"), set = shuffle(LESSONS[i].W.map((w, j) => ({ w: w[0], p: PIC[i][j], j }))).slice(0, 6), cards = shuffle(set.flatMap((x) => [{ j: x.j, t: x.w, w: x.w }, { j: x.j, t: x.p, w: x.w, pic: 1 }])); let open = [], left = 6, tries = 0;
  g.innerHTML = `<div class="card stage"><p class="mute">Find the word and its picture.</p><div class="mem">${cards.map((c, x) => `<button data-c="${x}" aria-label="Card ${x + 1}"></button>`).join("")}</div><p id="mm"></p></div>`;
  g.onclick = (e) => { const b = e.target.closest("[data-c]"); if (!b || b.classList.contains("up") || open.length > 1) return; const c = cards[+b.dataset.c]; b.classList.add("up"); if (c.pic) b.classList.add("em"); if (c.pic) b.innerHTML = c.t; else b.textContent = c.t; if (!c.pic) { quiet(); say(c.w); } open.push([b, c]); if (open.length < 2) return; tries++;
    const [[b1, c1], [b2, c2]] = open; if (c1.j === c2.j) { b1.classList.add("ok"); b2.classList.add("ok"); open = []; if (!--left) $("#mm").textContent = `Geschafft! ${tries} tries.`; } else setTimeout(() => { for (const [y] of open) { y.classList.remove("up", "em"); y.textContent = ""; } open = []; }, 1100); };
  g.scrollIntoView({ block: "center" });
}
// Plays a dialogue and shows which line is spoken
async function playDia(l, box, lines = l.D) { quiet(); const me = turn, off = () => $$(".bub", box).forEach((x) => x.classList.remove("on")); for (let j = 0; j < lines.length; j++) { if (me !== turn) return; off(); const el = $(`[data-line="${j}"]`, box); if (el) el.classList.add("on"); await say(lines[j].de, S.rate, lines[j].who === "B" ? 1.15 : 0.9); } if (me === turn) off(); }
