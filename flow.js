"use strict";
// ---- the study day: one topic, always the same order, one step after the other (#today, #day/<n>/<step>)
// n = unit of the A1 book (29 to 67), or 201 to 215 for the A2 path. Book pages keep their own record (S.steps), the other steps use S.flow.
S.flow = S.flow || {};
const PH = {
  w: ["🔄", "Aufwärmen", "Warm up", "Bring back old words and mistakes first. Then new things stay in your head."],
  n: ["🔤", "Neue Wörter", "New words", "Learn the words of today's topic. You need them in every step after this."],
  h: ["👂", "Hören", "Listen", "Hear people use these words. First without text, then with text."],
  g: ["🧱", "Grammatik", "One rule", "Understand one rule. Then build many sentences with it."],
  s: ["💬", "Sprechen", "Speak", "Now say it yourself, with today's words and today's rule."],
  l: ["📖", "Lesen und Schreiben", "Read and write", "Read a short text about the topic. Then write your own."],
  u: ["✏️", "Festigen", "Make it strong", "Exercises, and sentences for a real place."],
  p: ["🎯", "Prüfung", "Exam", "One exam task, so the format becomes easy."],
  z: ["🏁", "Abschluss", "Finish", "Check what you can do now."],
};
// What belongs to each lesson: word theme, second pattern, real-life place, exam task
const THOF = { 1: "people", 2: "jobs", 3: "this", 4: "table", 5: "living", 6: "tech", 7: "free", 8: "time", "9A": "food", "9B": "fruit", 10: "travel", 11: "bath", 12: "animals", 13: "town", 14: "colours", 15: "kitchen", 16: "clean", 17: "verbs", 18: "body", 19: "bed", 20: "adj", 21: "work", 22: "clothes", 23: "nature", 24: "drink" };
const PAT2 = { 2: 10, 3: 6, 7: 9, "9B": 2, 21: 20 };
const SITOF = { 1: "people", 2: "people", 3: "people", 4: "shop", 5: "shop", 6: "work", 7: "people", 8: "doctor", "9A": "shop", "9B": "eat", 10: "train", 11: "work", 12: "train", 13: "office", 14: "train", 15: "flat", 16: "flat", 17: "office", 18: "doctor", 19: "flat", 20: "work", 21: "office", 22: "work", 23: "people", 24: "eat" };
const EXOF = { 1: "form0", 2: "form1", 3: "form2", 4: "a1-h1-1", 5: "a1-l3-1", 6: "a1-h3-1", 7: "talkq", 8: "a1-h2-1", "9A": "talkr", "9B": "a1-l2-1", 10: "a1-h2-2", 11: "a1-l1-1", 12: "ea2", 13: "a1-h1-2", 14: "a1-l3-2", 15: "ea5", 16: "a1-h3-2", 17: "ea6", 18: "ea3", 19: "a1-l2-2", 20: "fast", 21: "talkr", 22: "a1-l1-2", 23: "ea4", 24: "ea1" };
const BIG = { 3: ["#mock/1", "Modelltest 1", "A complete A1 test with a clock."], 7: ["#mock/2", "Modelltest 2", "The last complete test. From 60 points you pass."] };
// The A2 path: 15 days, one pattern each
const A2N = Array.from({ length: 15 }, (_, i) => 201 + i), TH2 = THEMES.filter((t) => t.lv === 2), SIT2 = ["flat", "doctor", "work", "train", "office", "shop", "people", "work", "eat"], OFF2 = [];
const isA2 = (n) => n > 200, fUnits = (lv) => (lv === 2 ? A2N : ORDER), fTitle = (n) => (isA2(n) ? TH2[(n - 201) % TH2.length].t : isEnd(n) ? MODS[DAYS[n - 1].end].t : titleOf(n)), fName = (n) => (isA2(n) ? `A2, Tag ${n - 200}` : isEnd(n) ? `Modul ${DAYS[n - 1].end + 1}: Wiederholung und Test` : label(n));
const fGoal = (n) => (isA2(n) ? `Words for this topic, and the rule "${PAT[n - 181].g}".` : isEnd(n) ? "Repeat the whole module and take the test." : LESSONS[DAYS[n - 1].lesson].goal);
const FMEM = {};
// Steps of a day: k key, p phase, t title, m minutes, x material, b = page of the book, br = break
function flowOf(n) {
  if (FMEM[n]) return FMEM[n];
  const B = (k, p, m) => ({ k, p, t: STEP[k][0], m, b: 1 }), X = (k, p, t, m, x) => ({ k, p, t, m, x }), br = (k, m) => ({ k, br: 1, t: "Pause", m }), start = [X("due", "w", "Alte Wörter", 15), X("old", "w", "Alte Sätze", 10)];
  let f;
  if (isA2(n)) {
    const i = n - 201, o = i >= 8 && i < 14 ? OFF2[(i - 8) >> 1] : "", hs = setsOf(2, "h"), ls = setsOf(2, "l"), wr = wrOf(2);
    f = [...start, X("th", "n", "Neue Wörter", 30, TH2[i % TH2.length].id), X("lis", "h", "Hören wie in der Prüfung", 25, i < 8 ? hs[i].id : hs[(i - 8) % 8].id), br("p1", 10), X("pat", "g", "Regel und Sätze", 45, 20 + i), X("life", "s", "Echtes Leben", 20, SIT2[i % SIT2.length]), X("say", "s", "Sprechen wie in der Prüfung", 20, ["talkq", "tell" + (Math.floor(i / 3) % 6), "plan" + (Math.floor(i / 3) % 3)][i % 3]), br("p2", 40), X("rd", "l", "Lesen wie in der Prüfung", 25, i < 8 ? ls[i].id : ls[(i - 8) % 8].id), X("wrt", "l", "Schreiben", 30, wr[i % wr.length].id),
      ...(o ? [br("p3", 10), X("big", "p", i % 2 ? "Modelltest: Lesen" : "Modelltest: Hören", 30, [`#official/${o}/${i % 2 ? "l" : "h"}`, OFF.find((x) => x.id === o).n, "One part of a real model test."])] : i === 14 ? [br("p3", 10), X("big", "p", "Test A2", 105, ["#sim/l", "Test A2 mit Uhr", "A complete A2 test. From 60 points you pass."])] : []), X("finish", "z", "Mein Ergebnis", 5)];
  } else if (isEnd(n)) {
    const m = DAYS[n - 1].end, g = BIG[m];
    f = [...start, B("mag", "l", 20), B("comm", "s", 30), br("p1", 10), B("gram", "g", 20), B("review", "u", 40), br("p2", 40), B("job", "h", 25), B("exam", "p", 25), B("test", "p", 40), ...(g ? [br("p3", 10), X("big", "p", g[1], g[0].startsWith("#mock") ? 80 : 50, g)] : []), B("finish", "z", 10)];
  } else {
    const l = LESSONS[DAYS[n - 1].lesson], no = l.no;
    f = [...start, B("start", "n", 5), B("words", "n", 20), X("th", "n", "Mehr Wörter", 25, THOF[no]), B("dialogue", "h", 25), B("sound", "h", 10), br("p1", 10), B("grammar", "g", 30), X("pat", "g", "Sätze bauen", 30, PATOF[no] - 1), ...(PAT2[no] ? [X("pat2", "g", "Noch ein Muster", 20, PAT2[no] - 1)] : []), B("speak", "s", 20), B("reply", "s", 15), br("p2", 40), B("read", "l", 15), B("write", "l", 25), B("work", "u", 35), X("life", "u", "Echtes Leben", 20, SITOF[no]), br("p3", 10), X("ex", "p", "Prüfungsaufgabe", 20, EXOF[no]), B("finish", "z", 10)];
  }
  return (FMEM[n] = f);
}
const stepOf = (n, k) => flowOf(n).find((s) => s.k === k), fDone = (n, s) => !!((s.b ? S.steps : S.flow)[n] || {})[s.k], real = (n) => flowOf(n).filter((s) => !s.br), fEnd = (n) => (isA2(n) ? !!(S.flow[n] || {}).finish : isDone(n)), fHref = (n, s) => (s.b ? `#page/${n}/${s.k}` : `#day/${n}/${s.k}`);
const fNow = (n) => real(n).find((s) => !fDone(n, s)) || null, fDay = () => (LVN() === 2 ? A2N.find((n) => !fEnd(n)) || 215 : unit());
// The next open step; a break comes only when the step after it is next in the row
function fNext(n, k) { const f = flowOf(n), i = f.findIndex((s) => s.k === k), a = f[i + 1]; if (k === "finish") return null; if (a && a.br) return a; return f.slice(i + 1).find((s) => !s.br && !fDone(n, s)) || null; }
const fPrev = (n, k) => { const f = flowOf(n), i = f.findIndex((s) => s.k === k); return f.slice(0, i).reverse().find((s) => !s.br) || null; };
const goNext = (n, k) => { const s = fNext(n, k); go(s ? fHref(n, s) : "#today"); };
// Minutes still to do, breaks included as long as something comes after them
const fLeft = (n) => { const f = flowOf(n), i = f.findIndex((s) => !s.br && !fDone(n, s)); return i < 0 ? 0 : f.slice(i).filter((s) => s.br || !fDone(n, s)).reduce((a, s) => a + s.m, 0); };
// ---- goal of a step: [have, need, text]
const todayN = (f) => { const d = new Date().toDateString(); let n = 0; for (let i = S.events.length - 1; i >= 0 && new Date(S.events[i][0]).toDateString() === d; i--) if (f(S.events[i][1])) n++; return n; };
function fAim(n, s) {
  if (s.k === "due") { const r = ALLW.filter(dueW).length; return r ? [0, 1, `${r} ${r === 1 ? "word waits" : "words wait"} for you`] : [1, 1, "All old words are repeated"]; }
  if (s.k === "old") { const c = Math.min(10, todayN((k) => /^p\d/.test(k))); return [c, 10, `${c} of 10 sentences`]; }
  if (s.k === "th") { const w = themeOf(s.x).w, need = Math.min(12, w.length), c = w.filter((x) => boxOf(x) > 0).length; return [Math.min(c, need), need, `You know ${c} ${c === 1 ? "word" : "words"} of this topic. Goal: ${need}`]; }
  if (s.k === "pat" || s.k === "pat2") { const c = sN(s.x)[1]; return [Math.min(c, 20), 20, `${c} right ${c === 1 ? "sentence" : "sentences"}. Goal: 20`]; }
  if (s.k === "life") { const l = SIT.find((x) => x.id === s.x).s, c = l.filter((x) => (S.items["ps:" + x[0]] || [0, 0, 0, 0])[3] === today()).length; return [c, l.length, `${c} of ${l.length} sentences today`]; }
  const x = s.x; if (typeof x !== "string") return null;
  if (taskOf(x)) return exOf(x) && tdone(taskOf(x)) ? [1, 1, `${exOf(x)[0]} of ${exOf(x)[1]} right`] : [0, 1, "Answer all questions, then check"];
  if (WR.some((w) => w.id === x)) return (S.texts[x] || {}).date ? [1, 1, "Text written"] : [0, 1, "Write the text and check it"];
  if (x.startsWith("form")) return FORMS[+x[4]].f.every((_, i) => (S.ans[`form:${FORMS[+x[4]].id}.${i}`] || {}).ok !== undefined) ? [1, 1, "Form filled in"] : [0, 1, "Fill in the form and check it"];
  if (/^talk|^fast/.test(x)) { const c = Math.min(10, todayN((k) => k.startsWith("rs"))); return [c, 10, `${c} of 10 cards`]; }
  return null;
}
// ---- frame of every step: where am I, and one button to go on
function dayHead(n, k, tools) {
  const f = flowOf(n), s = stepOf(n, k), r = real(n), ps = [...new Set(r.map((x) => x.p))], u = fUnits(isA2(n) ? 2 : 1), cur = s.br ? "" : s.p;
  return `<div class="ph"><div class="pt"><a href="#today">← Heute</a><div><small>Tag ${u.indexOf(n) + 1}${s.br ? "" : `, Schritt ${r.indexOf(s) + 1} von ${r.length}`}</small><b>${esc(fTitle(n))}</b></div>${tools || "<span></span>"}</div>
      <nav class="bars">${ps.map((p) => { const a = r.filter((x) => x.p === p), d = a.every((x) => fDone(n, x)), t = a.find((x) => !fDone(n, x)) || a[0]; return `<a href="${fHref(n, t)}" class="${p === cur ? "now" : d ? "done" : ""}" ${p === cur ? 'aria-current="step"' : ""} title="${PH[p][1]}"><i></i><span>${PH[p][1]}</span></a>`; }).join("")}</nav></div>`;
}
function dayFoot(n, k, attr) {
  const p = fPrev(n, k), x = fNext(n, k), t = !x ? "Fertig für heute" : x.br ? "Pause" : `Weiter: ${x.t}`;
  return `<div class="foot"><div><button data-href="${p ? fHref(n, p) : "#today"}" aria-label="Step before">‹ Zurück</button><button class="next" ${attr || `data-fnext="${n}/${k}"`}>${esc(t)} ›</button></div></div>`;
}
const noTop = (h) => h.replace(/^\s*<p><a href="#[^"]*">‹[^<]*<\/a><\/p>/, "");
const mailView = (id) => { const w = WR.find((x) => x.id === id); return `<div class="card"><p class="big">${w.k}</p><ul>${w.p.map((y) => `<li>${esc(y)}</li>`).join("")}</ul></div>${writeBox(w.id, w.t, w.m, 1)}<details class="card"><summary><b>Fertige Sätze</b>, ready sentences for this text</summary>${WKIT.filter((y) => w.lv === 2 || !y[0].includes("A2")).map(([t, r]) => `<h3>${t}</h3>${r.map((y) => `<div class="line">${sb(y[0].replace(/ \/ /g, ". "))}<span><b>${esc(y[0])}</b><br><span class="mute small">${esc(y[1])}</span></span></div>`).join("")}`).join("")}</details>`; };
// The material of a step that is not a page of the book
function dayBody(n, s) {
  const x = s.x, G = `<div id="game"></div>`;
  if (s.k === "due") { const r = ALLW.filter(dueW).length; return `<p>These words come back today, before you forget them.</p>${r ? `<div class="row"><button class="main" data-wt="due">Start</button></div>` : `<div class="card"><p class="big">Nothing to repeat today.</p><p>Go on with the next step.</p></div>`}${G}`; }
  if (s.k === "old") { const m = missS().length; return `<p>${m ? "First the sentences that were wrong. Then a few from old patterns." : "Ten sentences from patterns you know."}</p><div class="row">${m ? `<button class="main" data-sp="miss/write">My mistakes (${m})</button>` : ""}<button class="${m ? "" : "main"}" data-sp="all/mix">10 old sentences</button></div>${G}`; }
  const h2 = (h) => h.replace(/<h1>(.*?)<\/h1>/, "<h2>$1</h2>");
  if (s.k === "th") return h2(noTop(P.things(0, x)));
  if (s.k === "pat" || s.k === "pat2") return h2(noTop(P.sentences(0, x + 1))).replace(/<div class="row">(?:<button data-href="#sentences\/\d+">[^<]*<\/button>)+<\/div>\s*$/, "");
  if (s.k === "life") return h2(noTop(P.life(0, x)));
  if (s.k === "big") return `<div class="card"><p class="big">${esc(x[1])}</p><p>${esc(x[2])} It opens on its own page. When you are ready, press <b>Heute</b> in the menu and go on here.</p><div class="row"><button class="main" data-href="${x[0]}">Open the test</button></div></div>`;
  if (s.k === "finish") return `<div class="card">${smile(n + ".a", `I can use the rule: ${PAT[n - 181].t}`)}${smile(n + ".b", "I know the new words of this topic.")}${smile(n + ".c", "I can speak about this topic for one minute.")}</div>${dayStats()}`;
  if (taskOf(x)) { const t = taskOf(x); return `<p class="mute">${SK4[t.s][1]}, Teil ${t.p}</p>` + noTop(P.task(0, x)).replace(/<h1>.*?<\/h1>/, `<h2>${XP[t.lv + t.s + t.p][0]}</h2>`).replace(/<button class="main" data-href="#(?:task|exam)[^"]*">[^<]*<\/button>/, "").replace(/<div class="foot"><div>.*?(<button class="next" data-tcheck="[^"]*">)([^<]*)<\/button><\/div><\/div>/, (_, b, c) => `<div class="row">${b.replace("next", "main")}${c}</button></div>`); }
  if (WR.some((w) => w.id === x)) return mailView(x);
  if (x.startsWith("form")) return formView(FORMS[+x[4]]).replace("<details", "<details open");
  if (x.startsWith("talk")) return `<p>${x === "talkq" ? "You get a card with a word. Ask a question with it." : "You get a picture. Make a polite request."}</p><div class="row"><button class="main" data-talk="${x[4]}">10 cards</button></div>${G}`;
  if (x === "fast") return `<p>The computer asks an exam question. You answer aloud before the clock ends.</p><div class="row">${secsPick()}<button class="main" data-fast>Start: 10 questions</button></div>${G}`;
  return /^tell/.test(x) ? `<p>Speak for about one minute. Say something about all four words.</p>${tellView(SPA2.l[+x[4]], +x[4]).replace("<details", "<details open")}` : `<p>You and your partner have different calendars. Find a time together.</p>${planView(SPA2.p[+x[4]], +x[4]).replace("<details", "<details open")}`;
}
P.day = (n, a, k) => {
  if (!(isA2(n) ? A2N : ORDER).includes(n)) return P.today(); const s = stepOf(n, k); if (!s || s.b) return P.today();
  if (S.exam.lv !== (isA2(n) ? 2 : 1)) S.exam = { ...S.exam, lv: isA2(n) ? 2 : 1, at: Date.now() };
  if (s.br) { const x = fNext(n, k); return `${dayHead(n, k)}<div class="card stage"><span class="hugep" aria-hidden="true">${s.m > 20 ? "🍽️" : "☕"}</span><h1>Pause</h1><p class="big">${s.m} minutes</p><p>${s.m > 20 ? "Eat something and go outside. Only 3 hours today? Then stop here and go on tomorrow." : "Stand up, drink water, look out of the window. No phone."}</p><div class="row"><button data-rest="${s.m}">⏱️ Start the clock</button></div></div>${dayFoot(n, k)}`; }
  const w = fAim(n, s);
  return `${dayHead(n, k)}<p class="kick">${PH[s.p][0]} ${PH[s.p][1]}, ${s.m} min</p><h1>${esc(s.t)}</h1>${w ? `<div class="aim ${w[0] >= w[1] ? "ok" : ""}" id="aim">${aimIn(w)}</div>` : ""}${dayBody(n, s)}${dayFoot(n, k)}`;
};
const aimIn = (w) => `<b>${w[0] >= w[1] ? "✓ " : ""}${esc(w[2])}</b>${w[1] > 1 ? barT(w[0], w[1]) : ""}`;
const upAim = () => { const [h, n, k] = location.hash.slice(1).split("/"), el = $("#aim"); if (h !== "day" || !el) return; const w = fAim(+n, stepOf(+n, k)); if (w) { el.innerHTML = aimIn(w); el.classList.toggle("ok", w[0] >= w[1]); } };
const dayStats = () => { const e = S.events.filter((x) => new Date(x[0]).toDateString() === new Date().toDateString()), w = new Set(e.filter((x) => x[1][0] === "w" && x[2]).map((x) => x[1])).size, m = Coach.dayMin(Coach.date()); return `<p class="big">Heute: ${w} ${w === 1 ? "word" : "words"}, ${sToday()} ${sToday() === 1 ? "sentence" : "sentences"}, ${hm(m)}</p>`; };
// ---- today
P.today = () => {
  const lv = LVN(), n = fDay(), u = fUnits(lv), r = real(n), s = fNow(n), done = r.filter((x) => fDone(n, x)).length, left = fLeft(n), dl = daysLeft(), open = u.filter((x) => !fEnd(x)).length, re = lv === 2 ? /^t2\d\d\.finish$/ : /^t\d\d\.finish$/, last = S.events.filter((e) => re.test(e[1]) && new Date(e[0]).toDateString() === new Date().toDateString()).pop(), rest = last && !done && open, now = new Date(), t0 = now.getHours() * 60 + now.getMinutes(), late = t0 < 300 || t0 + left > 1380;
  if (!s) return `<div class="xh"><div class="grow"><h1>Heute</h1></div>${lvSwitch()}</div><div class="card"><p class="big">You finished the whole A${lv} path. Sehr gut!</p><p>Now repeat the full tests until you have 80 points or more.</p><div class="row"><button class="main" data-href="#tests">Ganze Tests</button></div></div>`;
  let t = t0; const at = {}; { const f = flowOf(n); for (const x of f.slice(f.indexOf(s))) { if (x.br) { t += x.m; continue; } if (!fDone(n, x)) { if (!(x.p in at)) at[x.p] = t; t += x.m; } } }
  const ps = [...new Set(r.map((x) => x.p))], f = flowOf(n);
  return `${fileOk === false ? `<div class="card wrong">Your progress is saved in this browser, but not in the file. Please close the black window and open Start German Course again.</div>` : ""}
    <section class="xh tday"><div class="grow"><p class="kick">Tag ${u.indexOf(n) + 1} von ${u.length}, ${esc(fName(n))}</p><h1>${esc(fTitle(n))}</h1><p>${esc(fGoal(n))}</p>${rest ? `<p class="good">${esc(fName(+last[1].slice(1).split(".")[0]))} is done for today. Sehr gut!</p>${dayStats()}<p>Rest now. This is the plan for your next day. You can also start it now.</p>` : ""}
      <div class="row"><button class="${rest ? "" : "main"} bigb" data-href="${fHref(n, s)}">${done ? "Weiter" : rest ? "Start the next day now" : "Los geht's"}${rest ? "" : `: ${esc(s.t)}`}</button></div><p class="mute">${done} of ${r.length} steps done. ${rest ? `About ${hm(left)} with breaks.` : `Still ${hm(left)} with breaks. ${late ? "That is too much for tonight. Do a few steps and sleep, your place is saved." : `If you go on now, you finish at about ${clockT(Math.ceil((t0 + left) / 5) * 5)}.`}`}</p>${barT(done, r.length)}</div>${lvSwitch()}</section>
    <h2>So geht dein Tag</h2><p>Go from top to bottom. Every step prepares the next one. Only 3 hours today? Stop at the long break and go on tomorrow.</p>
    <ol class="fl">${ps.map((p, i) => { const a = r.filter((x) => x.p === p), d = a.every((x) => fDone(n, x)), nw = !d && s.p === p, B = f.slice(f.indexOf(a[a.length - 1]) + 1)[0]; return `<li class="${d ? "done" : nw ? "now" : ""}"><details ${nw ? "open" : ""}><summary><span class="fi" aria-hidden="true">${d ? "✓" : i + 1}</span><span class="grow"><b>${PH[p][1]}</b> <span class="mute">${PH[p][2]}</span><small>${PH[p][3]}</small></span><span class="ft">${!rest && !late && at[p] !== undefined ? `<b>${clockT(Math.round(at[p] / 5) * 5)}</b>` : ""}<small>${a.reduce((q, x) => q + x.m, 0)} min</small></span></summary><div class="fs">${a.map((x) => `<a href="${fHref(n, x)}" class="${fDone(n, x) ? "ok" : x === s ? "nx" : ""}"><span>${fDone(n, x) ? "✓" : x === s ? "▶" : "○"}</span><b>${esc(x.t)}</b><small>${esc(fWhat(n, x))}</small><small class="fm">${x.m} min</small></a>`).join("")}</div></details></li>${B && B.br ? `<li class="fp">${B.m > 20 ? "🍽️" : "☕"} Pause, ${B.m} min</li>` : ""}`; }).join("")}</ol>
    <div class="card xh"><label>Exam date <input type="date" id="xd" value="${esc(S.exam.date || "")}"></label><p class="grow">${dl === null ? `There are ${open} study days left in A${lv}. Put in your exam date, then you see if the time is enough.` : dl < 0 ? "Your exam date is over. Put in a new date." : `${dl} ${dl === 1 ? "day" : "days"} until the exam, ${open} study days left in A${lv}. ${dl >= open ? `That is enough time, with ${dl - open} free days.` : "That is not enough for one topic a day. On some days, take the next topic too."}`}</p></div>`;
};
// One line that says what is inside a step
function fWhat(n, s) {
  const l = isA2(n) || isEnd(n) ? null : LESSONS[DAYS[n - 1].lesson], x = s.x;
  if (l && s.b) return { start: "what is it about?", words: `${l.W.length} words with pictures`, dialogue: l.dt, sound: SOUND[DAYS[n - 1].lesson].t, grammar: "the rule of the lesson", speak: "repeat, then play a role", reply: "answer before the clock ends", read: "a short text", write: "your own text", work: "words, listening, grammar", finish: "what can I do now?" }[s.k];
  if (s.b) return STEP[s.k][2].split(". ")[0].replace(/\.$/, "");
  if (s.k === "due") return "words from the last days"; if (s.k === "old") return "your mistakes come first"; if (s.k === "th") return themeOf(x).t; if (s.k === "pat" || s.k === "pat2") return PAT[x].g; if (s.k === "life") return SIT.find((y) => y.id === x).t; if (s.k === "big") return x[1] === s.t ? "with a clock or original recording" : x[1]; if (s.k === "finish") return "what can I do now?";
  if (taskOf(x)) { const t = taskOf(x); return `${SK4[t.s][1]}: ${XP[t.lv + t.s + t.p][0]}`; } if (WR.some((w) => w.id === x)) return "Schreiben: " + WR.find((w) => w.id === x).k; if (x.startsWith("form")) return "Schreiben: Formular"; return { talkq: "Sprechen: Fragekarten", talkr: "Sprechen: um etwas bitten", fast: "Sprechen: schnell antworten" }[x] || (x.startsWith("tell") ? "Sprechen: von sich erzählen" : "Sprechen: zusammen planen");
}
// ---- the A2 days on #book
const way2 = () => { const c = fDay(); return `<details class="mod m4" open><summary><span class="mn">A2</span><span class="grow"><b>15 Tage</b><small>One rule and one topic a day</small></span><span>${A2N.filter(fEnd).length}/15</span></summary>${A2N.map((n) => { const r = real(n), d = r.filter((x) => fDone(n, x)).length, s = fNow(n) || r[0]; return `<a class="les ${fEnd(n) ? "done" : ""}" href="${fHref(n, s)}"><span class="ln">${n - 200}</span><span class="grow"><b>${esc(fTitle(n))}${n === c ? " (heute)" : ""}</b><small>${esc(PAT[n - 181].g)}</small>${barT(d, r.length)}</span></a>`; }).join("")}</details>`; };
let restT = null;
$("#v").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset; setTimeout(upAim, 60);
  if (d.fnext) { const [a, k] = d.fnext.split("/"), n = +a, s = stepOf(n, k); quiet(); if (!s.br) { (S.flow[n] = S.flow[n] || {})[k] = 1; S.events.push([Date.now(), `t${n}.${k}`, 1]); save(); } goNext(n, k); }
  else if (d.rest) { clearInterval(restT); let s = +d.rest * 60; const f = () => { if (!b.isConnected || s < 0) { clearInterval(restT); if (b.isConnected) { b.textContent = "⏱️ The break is over"; if (voice) say("Die Pause ist zu Ende."); } return; } b.textContent = `⏱️ ${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; s--; }; f(); restT = setInterval(f, 1000); }
});
