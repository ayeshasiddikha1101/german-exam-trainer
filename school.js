"use strict";
// ---- timetable: each weekday has a length and a start time
const WD = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], LEN = { full: "Full lesson", half: "Half the time", off: "Free" };
if (!Array.isArray(S.tt) || S.tt.length !== 7) S.tt = WD.map(() => ({ len: "full", at: "09:00" }));
const wdOf = (d) => (d.getDay() + 6) % 7, clockT = (m) => `${Math.floor(m / 60) % 24}:${String(m % 60).padStart(2, "0")}`, toMin = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
const cutT = (m, len) => (len === "half" ? Math.max(5, Math.round(m / 10) * 5) : m);
// A weak skill gets up to 10 minutes more, a strong one 5 less; no page below 5 minutes.
const baseMin = (k) => Math.max(5, STEP[k][1] + Math.max(-5, Math.min(10, Coach.plan().shift[k] || 0)));
const mins = (k) => cutT(baseMin(k), S.tt[wdOf(new Date())].len);
function slots(n, day) {
  const out = []; let t = toMin(day.at);
  const shift = Coach.plan().shift;
  for (const s of flowOf(n)) {   // the same order as Heute
    const m = s.br ? s.m : cutT(s.m + Math.max(-5, Math.min(10, shift[s.k] || 0)), day.len);
    out.push({ a: t, b: t + m, name: s.t, ...(s.br ? {} : { k: s.k, s }) }); t += m;
  }
  return out;
}
// Which course day falls on which date from today on
function calendar() {
  const out = [], d = new Date(); d.setHours(12, 0, 0, 0); let i = 0;
  const doneToday = S.events.some((e) => /^t\d+\.finish$/.test(e[1]) && new Date(e[0]).toDateString() === new Date().toDateString()) && !real(unit()).some((x) => fDone(unit(), x));   // the next lesson is already open: it belongs to today
  const todo = ORDER.filter((n) => !isDone(n) && pos(n) >= pos(S.day));
  for (let j = 0; j < 400 && i < todo.length; j++) { const c = S.tt[wdOf(d)], free = c.len === "off", done = !j && doneToday; out.push({ d: new Date(d), c, n: free || done ? null : todo[i++], done }); d.setDate(d.getDate() + 1); }
  return { days: out, end: i === todo.length && out.length ? out[out.length - 1].d : null };
}
const fmt = (d) => `${d.getDate()}.${d.getMonth() + 1}.`;
// ---- writing: texts wait here for a correction; the teacher's answers are in corrections.json
let CORR = {}, corrRaw = "{}";
const loadCorr = () => fetch("corrections.json").then((r) => (r.ok ? r.text() : "{}")).then((t) => { if (t.trim() === corrRaw.trim()) return; CORR = JSON.parse(t); corrRaw = t; const el = document.activeElement; if (!(el && /TEXTAREA|INPUT/.test(el.tagName)) && !$("[data-g],[data-l],[data-w],[data-ro]")) render(); }).catch(() => {});
const corrOf = (id) => { const x = S.texts[id], c = CORR[id]; return x && x.date && c && c.for === x.date ? c : null; };
const newCorr = () => Object.keys(S.texts).filter((id) => corrOf(id) && S.texts[id].seen !== S.texts[id].date);
const words = (t) => (t.match(/[\p{L}\d]+/gu) || []).length;
const NOUNS = new Set(LESSONS.flatMap((l) => l.W).map((w) => (/^(der|die|das) ([A-ZÄÖÜ][a-zäöüß]+)/.exec(w[0]) || [])[2]).filter(Boolean).map((x) => x.toLowerCase()));
function hints(t, mail) {
  const out = [], n = words(t); if (n < 20) out.push(`Only ${n} words. Try to write about 30.`);
  const low = t.split(/(?<=[.?!])\s+/).filter((s) => /^[a-zäöü]/.test(s.trim())); if (low.length) out.push(`Start each sentence with a capital letter: "${low[0].trim().slice(0, 30)}…"`);
  const nouns = [...t.matchAll(/\b(?:der|die|das|den|dem|ein|eine|einen|einem|mein|meine|meinen|kein|keine|keinen) ([a-zäöüß]+)/g)].map((m) => m[1]).filter((w) => NOUNS.has(w)); if (nouns.length) out.push(`Nouns need a capital letter: ${[...new Set(nouns)].map((w) => w[0].toUpperCase() + w.slice(1)).join(", ")}.`);
  if (/(^|\s)i(\s|$)|\b(and|the|is|have|because)\b/.test(t)) out.push("There may be an English word in your text.");
  if (t.trim() && !/[.?!]/.test(t)) out.push("Use a full stop after each sentence.");
  const s = t.split(/(?<=[.?!])\s+|\n+/).map((x) => x.trim());
  for (const x of s) {
    for (const y of x.split(/, (?:und |aber |denn )?/)) { const v = /^((?:[Hh]eute|[Mm]orgen|[Gg]estern|[Dd]ann|[Dd]anach|[Zz]uerst|[Jj]etzt|[Ss]päter|[Ll]eider|[AaIi]m [A-ZÄÖÜ][a-zäöüß]+)) (ich|du|er|sie|es|wir|ihr|man) /.exec(y); if (v) out.push(`After "${v[1]}" the verb comes next, then "${v[2]}": "${y.slice(0, 40)}"`); }
    const i = /^Ich ([a-zäöüß]{3,}en)\b/.exec(x); if (i) out.push(`Look at "Ich ${i[1]}". With ich most verbs end in -e.`);
    for (const y of x.split(/,| und | aber | oder | denn /)) {
    const b = /\b(habe|hast|hat|haben) (?:.* )?(gegangen|gefahren|gekommen|geblieben|geflogen|gewesen|aufgestanden|angekommen)\b/.exec(y); if (b) out.push(`"${b[2]}" goes with sein, not with haben: ich bin ... ${b[2]}.`);
    const g = /\b(?:bin|bist|ist|sind) (?:.* )?(gemacht|gekauft|gegessen|getrunken|gesehen|gelernt|gearbeitet|gespielt|geschlafen)\b/.exec(y); if (g) out.push(`"${g[1]}" goes with haben: ich habe ... ${g[1]}.`);
    }
    const m = /\b(mit|bei|von|nach|seit) (das|die|mein|meine|dein|deine|ein|eine)\b/.exec(x); if (m) out.push(`After "${m[1]}" use the dative: dem, der, einem, einer, meinem, meiner. You wrote "${m[0]}".`);
    const e = /\b([Ww]eil|[Dd]ass|[Ww]enn|[Oo]b) (?:ich|du|er|sie|es|wir|ihr|man|Sie|(?:der|die|das|mein|meine|dein|deine|unser|unsere|ein|eine) [A-ZÄÖÜ][a-zäöüß]+) (bin|bist|ist|sind|seid|war|habe|hast|hat|haben|hatte|muss|musst|müssen|kann|kannst|können|will|willst|wollen|möchte|möchtest|möchten|darf|soll|lerne|lernst|lernt|arbeite|arbeitest|arbeitet|gehe|gehst|geht|komme|kommst|kommt|wohne|wohnt|mache|macht|brauche|braucht|fahre|fährt|spiele|spielt) (?!und |oder |aber )([\p{L}\d][^,.?!]*)/u.exec(x); if (e) out.push(`After "${e[1]}" the verb goes to the end: "... ${e[3].trim()} ${e[2]}".`);
    const k = /\bnicht (ein|eine|einen)\b/.exec(x); if (k) out.push(`Say "k${k[1]}", not "nicht ${k[1]}".`);
    const w = /\b(kann|kannst|können|muss|musst|müssen|will|willst|wollen|möchte|möchtest|darf|soll) (?:(?:ich|du|er|sie|wir|Sie) )?(gehen|kommen|arbeiten|spielen|lernen|machen|kaufen|essen|trinken|fahren|sprechen|finden) [a-zäöüßA-ZÄÖÜ]/.exec(x); if (w && !/ (und|oder|aber|denn) /.test(x)) out.push(`After "${w[1]}" the second verb goes to the end: "... ${w[2]}."`);
  }
  if (mail && !/^\s*(hallo|lieber?|guten|hi|sehr geehrte)/i.test(t)) out.push("Begin with a greeting, for example Lieber Martin or Hallo.");
  if (mail && !/(grüße|gruß|grüßen|bis bald|tschüss)/i.test(t)) out.push("End with a closing, for example Viele Grüße and your first name.");
  return out;
}
// The course's own check of a free text, with questions to look at it again
const MAILQ = ["I wrote something about the first point.", "I wrote something about the second point.", "I wrote something about the third point.", "I have a greeting and a closing with my name.", "Most verbs are in the right place and form."];
const selfCheck = (t, mail) => { const h = hints(t, mail); return `<div class="tip"><b>${h.length ? "Look at this again" : "No typical mistakes found"}</b>${h.map((x) => `<p>${esc(x)}</p>`).join("")}<p class="mute">Read it once more: Is the verb in place 2? Does it fit ich, du, er? Do nouns have a capital letter? The course finds typical mistakes, not every one.</p></div>`; };
const corrView = (c) => `<div class="fix"><p class="good">Corrected${c.points != null ? `: ${c.points} of 10 points` : ""}</p>${c.good ? `<p>${esc(c.good)}</p>` : ""}<p class="pre"><b>${esc(c.corrected)}</b></p>${sb(c.corrected)}${(c.mistakes || []).map((m) => `<div class="line"><span><span class="wrong">${esc(m.wrong)}</span> → <span class="good">${esc(m.right)}</span><br>${esc(m.why)}</span></div>`).join("")}${c.next ? `<p class="tip"><b>Practise next:</b> ${esc(c.next)}</p>` : ""}${(c.drills || []).length ? `<div class="card in"><p><b>New exercises from your mistakes</b></p>${c.drills.map((x, j) => (x[0].includes("___") ? gapRow : (y, k) => orderRow([y[1], y[0]], k))(x, `c${c.for}.${j}`)).join("")}${checkBtn}</div>` : ""}</div>`;
function writeBox(id, task, model, mail) {
  const x = S.texts[id] || {}, c = corrOf(id);
  return `<div class="card wb" data-id="${id}" data-mail="${mail ? 1 : ""}"><p><b>${esc(task)}</b></p><textarea rows="7" lang="de" spellcheck="false" data-draft="${id}" aria-label="Your German text">${esc(x.draft ?? x.text ?? "")}</textarea><div class="row"><button class="main" data-send="${id}" data-task="${esc(task)}">${x.date ? "Save and check again" : "Save and check"}</button><button data-hint="${id}">Quick check</button><span class="mute" data-count>${words(x.draft ?? x.text ?? "")} words</span></div><div data-out></div>
    ${x.date ? (c ? corrView(c) : `<p class="good">Saved.</p>${selfCheck(x.text || "", mail)}`) + (model ? `<details><summary>Example answer</summary><p class="pre">${esc(model)}</p></details>` : "") : ""}</div>`;
}
// ---- mock test
const SEC = { h: ["Hören", "Listening", 20], l: ["Lesen", "Reading", 25], w: ["Schreiben", "Writing", 20], s: ["Sprechen", "Speaking", 15] };
const M = (n) => (S.mock[n] = S.mock[n] || { a: {}, t: {}, done: {}, plays: {} }), KEYS = Object.keys(SEC);
const p25 = (raw) => (raw * 25) / 15;
function mockScore(n) {
  const m = M(n), c = corrOf("m" + n), mail = c && c.points != null ? Math.max(0, Math.min(10, c.points)) : m.self ? m.self.filter(Boolean).length * 2 : null, d = m.done, all = KEYS.every((k) => k in d);
  const parts = { h: d.h, l: d.l, w: "w" in d ? d.w + (mail ?? 0) : undefined, s: d.s }, sum = Object.values(parts).reduce((a, x) => a + (x ? p25(x) : 0), 0);
  return { parts, mail, all, sum: Math.round(sum), max: Math.round(sum + (mail === null ? p25(10) : 0)) };
}
const radio = (key, opts, right, m, k) => `<div class="opts">${opts.map((o, i) => { const v = String(i), me = m.a[key] === v, done = k in m.done, r = i === right; return `<label class="${done ? (r ? "ok" : me ? "no" : "") : ""}"><input type="radio" name="${key}" value="${v}" data-m="${key}" ${me ? "checked" : ""} ${done ? "disabled" : ""}><span>${esc(o)}</span></label>`; }).join("")}</div>`;
const tf = (key, right, m, k) => radio(key, ["Richtig", "Falsch"], right ? 0 : 1, m, k);
function play(key, max, m, done) { const left = max - (m.plays[key] || 0); return `<button data-play="${key}" data-max="${max}" ${left < 1 && !done ? "disabled" : ""}>${done ? "Play again" : `Play (${left} left)`}</button>`; }
const heard = (x, done) => (done ? `<p class="mute small">${x.d.map(esc).join("<br>")}</p>` : "");
const rate3 = (key, max, m, done) => `<div class="opts">${(max === 1 ? ["Not yet", "Good"] : max === 2 ? ["Not yet", "With mistakes, but clear", "Good"] : ["Not yet", "A little", "Most of it", "All, clearly"]).map((o, i) => `<label><input type="radio" name="${key}" value="${i}" data-m="${key}" ${m.a[key] === String(i) ? "checked" : ""} ${done ? "disabled" : ""}><span>${o}</span></label>`).join("")}</div>`;
const model = (t) => `<details><summary>Example</summary><p>${sb(t)}${esc(t)}</p></details>`;
const PART = {
  h(T, m, d) {
    const q = (p, x, i, max) => `<div class="card"><p><b>${i + 1}.</b> ${esc(x.q)}</p>${play(p + i, max, m, d)}${x.o ? radio(p + i, x.o, x.r, m, "h") : tf(p + i, x.r, m, "h")}${heard(x, d)}</div>`;
    return `<h2>Teil 1</h2><p class="mute">Short conversations. You hear each one twice. Read the question first.</p>${T.H1.map((x, i) => q("H1", x, i, 2)).join("")}<h2>Teil 2</h2><p class="mute">Announcements. You hear each one only once. Right or wrong?</p>${T.H2.map((x, i) => q("H2", x, i, 1)).join("")}<h2>Teil 3</h2><p class="mute">Phone messages. You hear each one twice.</p>${T.H3.map((x, i) => q("H3", x, i, 2)).join("")}`;
  },
  l(T, m, d) {
    let c = 0; return `<h2>Teil 1</h2><p class="mute">Read two messages. Right or wrong?</p>${T.L1.map((x) => `<div class="card"><p class="pre letter">${esc(x.t)}</p>${x.q.map((y) => { const k = "L1" + c++; return `<p><b>${c}.</b> ${esc(y[0])}</p>${tf(k, y[1], m, "l")}`; }).join("")}</div>`).join("")}<h2>Teil 2</h2><p class="mute">Which website helps you?</p>${T.L2.map((x, i) => `<div class="card"><p><b>${i + 1}.</b> ${esc(x.q)}</p>${radio("L2" + i, x.o, x.r, m, "l")}</div>`).join("")}<h2>Teil 3</h2><p class="mute">Signs. Right or wrong?</p>${T.L3.map((x, i) => `<div class="card"><p class="mute">${esc(x.p)}</p><p class="letter"><b>${esc(x.t)}</b></p><p><b>${i + 1}.</b> ${esc(x.q)}</p>${tf("L3" + i, x.r, m, "l")}</div>`).join("")}`;
  },
  w(T, m, d, n) {
    const x = S.texts["m" + n] || {}, t = m.a.mail || "", c = corrOf("m" + n);
    return `<h2>Teil 1</h2><p class="mute">Fill in the five empty fields.</p><div class="card"><p>${esc(T.F.t)}</p><div class="letter"><p><b>${esc(T.F.title)}</b></p>${T.F.given.map((g) => `<p>${esc(g[0])}: ${esc(g[1])}</p>`).join("")}${T.F.f.map((f, i) => `<div class="fld"><label for="f${i}">${esc(f[0])}</label><input type="text" id="f${i}" data-m="F${i}" value="${esc(m.a["F" + i] || "")}" ${d ? "disabled" : ""} autocomplete="off">${d ? `<span class="${formOk(f, m.a["F" + i]) ? "good" : "wrong"}">${formOk(f, m.a["F" + i]) ? "Richtig" : "→ " + esc(f[1][0])}</span>` : ""}</div>`).join("")}</div></div>
      <h2>Teil 2</h2><p class="mute">Write about 30 words. Say something about each point.</p><div class="card"><p>${esc(T.W.t)}</p><ul>${T.W.p.map((y) => `<li>${esc(y)}</li>`).join("")}</ul><textarea rows="8" lang="de" spellcheck="false" data-m="mail" aria-label="Your e-mail" ${d ? "disabled" : ""}>${esc(t)}</textarea><p class="mute" data-count>${words(t)} words</p>${d ? (c ? corrView(c) : `${selfCheck(t, true)}<p><b>Give yourself points.</b> Compare with the example. 2 points for each tick.</p>${MAILQ.map((q, i) => `<label class="ck"><input type="checkbox" data-self="${n}/${i}" ${(m.self || [])[i] ? "checked" : ""}> ${q}</label>`).join("")}<p id="selfsum">${m.self ? `<b>${m.self.filter(Boolean).length * 2} of 10 points</b>` : ""}</p>`) + `<details><summary>Example answer</summary><p class="pre">${esc(T.W.m)}</p></details>` : ""}</div>`;
  },
  s(T, m, d) {
    const ask = (key, max) => rate3(key, max, m, d);
    return `<p class="tip">Speak aloud. Then open the example and give yourself honest points. In the real exam you speak with other people and two examiners.</p><h2>Teil 1</h2><div class="card"><p><b>Introduce yourself:</b> Name, Alter, Land, Wohnort, Sprachen, Beruf, Hobby.</p><p>Then spell your family name aloud and say a phone number.</p>${ask("S1", 3)}</div>
      <h2>Teil 2</h2><p class="mute">You get a word. Ask a question with it. Then answer the computer's question.</p>${T.S2.map((x, i) => `<div class="card"><p>Thema: <b>${esc(x[0])}</b></p><p class="big">${esc(x[1])}</p><p><b>Your question</b></p>${model(x[2])}${ask("S2q" + i, 2)}<p><b>Now answer:</b> ${sb(x[3])}</p>${d ? `<p class="mute">${esc(x[3])}</p>` : ""}${model(x[4])}${ask("S2a" + i, 1)}</div>`).join("")}
      <h2>Teil 3</h2><p class="mute">Ask for something politely. Then react to what the computer asks.</p>${T.S3.map((x, i) => `<div class="card"><p class="big">${esc(x[0])}</p><p><b>Your request</b></p>${model(x[1])}${ask("S3q" + i, 2)}<p><b>Now react:</b> ${sb(x[2])}</p>${d ? `<p class="mute">${esc(x[2])}</p>` : ""}${model(x[3])}${ask("S3a" + i, 1)}</div>`).join("")}`;
  },
};
const formOk = (f, v) => f[1].some((x) => norm(x) === norm(v || ""));
function mark(n, k) {
  const T = MOCKS[n - 1], a = M(n).a, hit = (key, r) => (a[key] === String(typeof r === "boolean" ? (r ? 0 : 1) : r) ? 1 : 0), sum = (p, l) => l.reduce((s, x, i) => s + hit(p + i, x.r), 0);
  if (k === "h") return sum("H1", T.H1) + sum("H2", T.H2) + sum("H3", T.H3);
  if (k === "l") return T.L1.flatMap((x) => x.q).reduce((s, y, i) => s + hit("L1" + i, y[1]), 0) + sum("L2", T.L2) + sum("L3", T.L3);
  if (k === "w") return T.F.f.filter((f, i) => formOk(f, a["F" + i])).length;
  return ["S1", "S2q0", "S2q1", "S2a0", "S2a1", "S3q0", "S3q1", "S3a0", "S3a1"].reduce((s, x) => s + (+a[x] || 0), 0);
}
const NEED = (n) => ({ h: 15, l: 15, s: 9 });
function handIn(n, k) {
  const m = M(n), given = Object.keys(m.a).filter((x) => x[0].toLowerCase() === k).length, miss = k === "w" ? (words(m.a.mail || "") ? 0 : 1) : NEED(n)[k] - given;
  if (miss > 0 && !confirm(k === "w" ? "Your e-mail is empty. Hand in anyway?" : `${miss} answers are missing. Hand in anyway?`)) return;
  if (k === "w" && words(m.a.mail || "")) S.texts["m" + n] = { task: MOCKS[n - 1].W.t + " " + MOCKS[n - 1].W.p.join(" "), text: m.a.mail, date: Date.now() };
  m.done[k] = mark(n, k); S.events.push([Date.now(), "tm" + n + "." + k, 1]);
  if (KEYS.every((x) => x in m.done)) m.date = Coach.date();
  save(); render();
}
let mockClock = null;
function mockTimer(n, k) {
  const m = M(n); if (k in m.done) return; if (!m.t[k]) { m.t[k] = Date.now(); save(); }
  const tick = () => { const el = $("#tm"); if (!el) return clearInterval(mockClock); const left = SEC[k][2] * 60 - Math.floor((Date.now() - m.t[k]) / 1000); el.className = left < 0 ? "wrong" : ""; el.textContent = left < 0 ? "Time is up. Hand in now." : `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")} left`; };
  tick(); mockClock = setInterval(tick, 1000);
}
const verdict = (s) => (s.sum >= 60 ? "You passed this practice test." : s.mail === null && s.max >= 60 ? "Open Schreiben and give your e-mail points. They decide if you pass." : "Not passed yet. Practise the weakest part, then try again.");
Object.assign(P, {
  timetable() {
    const now = new Date(), c = S.tt[wdOf(now)], cal = calendar(), t = cal.days[0], cur = now.getHours() * 60 + now.getMinutes(), n = t && t.n;
    return `<h1>Woche</h1>${n ? `<p>Today: <b>${label(n)}</b>, ${esc(titleOf(n))}</p><div class="card tt">${slots(n, c).map((s) => `<div class="${s.k ? "" : "pause"} ${cur >= s.a && cur < s.b ? "nowt" : ""}"><span>${clockT(s.a)}–${clockT(s.b)}</span>${s.k ? `<a href="${fHref(n, s.s)}">${s.name}</a>${fDone(n, s.s) ? `<span class="good">done</span>` : ""}` : `<i>${s.name}</i>`}</div>`).join("")}</div>` : `<div class="card"><p>${t && t.done ? "You finished a lesson today. The next one is planned for your next study day." : t ? "Today is free. Rest, or do ten minutes of word cards." : "You finished the book."}</p></div>`}
      <h2>My week</h2><div class="card"><table><tr><th>Day</th><th>Length</th><th>Start</th></tr>${WD.map((w, i) => `<tr><td>${w}</td><td><select data-tt="${i}/len" aria-label="${w}, length">${Object.entries(LEN).map(([k, v]) => `<option value="${k}" ${S.tt[i].len === k ? "selected" : ""}>${v}</option>`).join("")}</select></td><td>${S.tt[i].len === "off" ? "" : `<input type="time" step="300" value="${S.tt[i].at}" data-tt="${i}/at" aria-label="${w}, start">`}</td></tr>`).join("")}</table></div>
      ${cal.days.length ? `<h2>The next days</h2><div class="card"><table><tr><th>Date</th><th>Lesson</th><th>Time</th></tr>${cal.days.slice(0, 7).map((x) => { const s = x.n ? slots(x.n, x.c) : null; return `<tr><td>${WD[wdOf(x.d)].slice(0, 3)} ${fmt(x.d)}</td><td>${x.n ? `<a href="${fHref(x.n, fNow(x.n) || real(x.n)[0])}">${label(x.n)}: ${esc(titleOf(x.n))}</a>` : x.done ? "Done for today" : "Free"}</td><td>${s ? `${clockT(s[0].a)}–${clockT(s[s.length - 1].b)}` : ""}</td></tr>`; }).join("")}</table></div>` : ""}
      <p>${cal.end ? `With this week you finish the book on <b>${cal.end.getDate()}.${cal.end.getMonth() + 1}.${cal.end.getFullYear()}</b>.` : cal.days.length ? "Choose at least one study day." : ""}</p><button data-print>Print the timetable</button>`;
  },
  writing() {
    const ids = Object.keys(S.texts).filter((i) => S.texts[i].date).sort((a, b) => S.texts[b].date - S.texts[a].date);
    return `<h1>My texts</h1><p>Write a text, save it, and the book checks it for typical mistakes at once. Then read it aloud.</p>
      <h2>A new text</h2>${writeBox("new", "Write anything: an e-mail you need, a message, your day. Please leave out private data such as addresses.")}
      ${ids.length ? `<h2>All my texts</h2>${ids.map((i) => `<details class="card" ${i === ids[0] ? "open" : ""}><summary><b>${/^u/.test(i) ? "Lektion " + LESSONS[+i.slice(1)].no : /^m/.test(i) ? "Mock test " + i.slice(1) : /^e/.test(i) ? "Exam training" : "Own text"}</b>, ${fmt(new Date(S.texts[i].date))}</summary><p class="mute">${esc(S.texts[i].task)}</p><p class="pre">${esc(S.texts[i].text)}</p>${selfCheck(S.texts[i].text, /^[me]/.test(i))}</details>`).join("")}` : ""}`;
  },
  mock(n, k) {
    if (!MOCKS[n - 1]) return `<h1>Mock A1 test</h1><p>Practice tests with the four parts of the A1 exam. Each takes about 80 minutes. The texts are my own, not official exam texts.</p>
      ${MOCKS.map((_, i) => { const no = i + 1, m = S.mock[no] || { done: {} }, s = S.mock[no] ? mockScore(no) : null, nx = KEYS.find((x) => !(x in m.done)); return `<div class="card"><p class="big">Test ${no}</p><p class="mute">${no === 1 ? "Take it after A1.1. It shows where you stand." : "Take it after A1.2 and compare."}</p>
        ${s && Object.keys(m.done).length ? `<table><tr><th>Part</th><th>Points</th></tr>${KEYS.map((x) => `<tr><td><a href="#mock/${no}/${x}">${SEC[x][0]} <span class="mute">${SEC[x][1]}</span></a></td><td>${s.parts[x] === undefined ? "–" : Math.round(p25(s.parts[x])) + " of 25" + (x === "w" && s.mail === null ? ", without the e-mail" : "")}</td></tr>`).join("")}</table>` : ""}
        ${s && s.all ? `<p class="big">${s.sum} of 100${s.mail === null ? `, up to ${s.max} with the e-mail` : ""}</p><p>${verdict(s)} You need 60.</p>${nextUp(1, Object.fromEntries(KEYS.map((x) => [x, p25(s.parts[x] || 0)])))}<button data-again="${no}">Take it again</button>` : `<div class="row"><button class="main" data-href="#mock/${no}/${nx}">${Object.keys(m.done).length ? "Continue" : "Start"}: ${SEC[nx][0]}</button></div>`}</div>`; }).join("")}
      ${S.mockLog.length ? `<h2>Earlier results</h2><div class="card">${S.mockLog.map((x) => `<p>Test ${x.n}, ${x.date.split("-").reverse().join(".")}: <b>${x.sum} of 100</b>${x.mail === null ? " (without the e-mail)" : ""}</p>`).join("")}</div>` : ""}`;
    const m = M(n), d = k in m.done, i = KEYS.indexOf(k), nx = KEYS[i + 1];
    return `<div class="ph"><div class="pt"><a href="#mock">← Tests</a><div><small>Mock test ${n}</small><b>${SEC[k][0]}</b></div><b id="tm"></b></div><nav class="bars">${KEYS.map((x) => `<a href="#mock/${n}/${x}" class="${x === k ? "now" : x in m.done ? "done" : ""}"><i></i><span>${SEC[x][0]}</span></a>`).join("")}</nav></div>
      <h1>${SEC[k][0]}</h1><p class="mute">${SEC[k][1]}, ${SEC[k][2]} minutes, 25 points.${d ? "" : " No dictionary, no help."}</p>${d ? `<p class="tip"><b>${m.done[k]} of ${k === "w" ? "5 for the form" : "15 right"}.</b> Look at what went wrong below.</p>` : ""}
      ${PART[k](MOCKS[n - 1], m, d, n)}<div class="foot"><div><button data-href="#mock">Back</button>${d ? `<button class="next" data-href="${nx ? `#mock/${n}/${nx}` : "#mock"}">${nx ? "Continue: " + SEC[nx][0] : "See my result"}</button>` : `<button class="next" data-hand="${n}/${k}">Hand in</button>`}</div></div>`;
  },
});
$("#v").addEventListener("click", async (e) => {
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.hand) { const [n, k] = d.hand.split("/"); handIn(+n, k); }
  else if (d.play) { const [, n] = location.hash.split("/"), m = M(+n), done = "h" in m.done, T = MOCKS[n - 1], x = T[d.play.slice(0, 2)][+d.play.slice(2)]; if (!voice) { $("#warn").scrollIntoView(); return; }
    if (!done) { m.plays[d.play] = (m.plays[d.play] || 0) + 1; save(); const left = +d.max - m.plays[d.play]; b.textContent = `Play (${left} left)`; b.disabled = left < 1; } sayAll(x.d.map((t, i) => ({ de: t, who: i % 2 ? "B" : "A" })), 0.9); }
  else if (d.again) { const n = +d.again, s = mockScore(n); if (confirm("Start this test again? Your old result stays in the list.")) { S.mockLog.push({ n, date: M(n).date || Coach.date(), sum: s.sum, mail: s.mail }); delete S.mock[n]; save(); go(`#mock/${n}/h`); } }
  else if (d.send) { const box = b.closest(".wb"), t = $("textarea", box).value.trim(); if (!words(t)) { $("[data-out]", box).innerHTML = `<p class="wrong">Write something first.</p>`; return; } const id = d.send === "new" ? "f" + Date.now() : d.send; S.texts[id] = { task: d.task, text: t, date: Date.now() }; if (d.send === "new") delete S.texts.new; S.events.push([Date.now(), "tw." + id, 1]); save(); const y = scrollY; render(); scrollTo(0, y); }
  else if (d.hint) { const box = b.closest(".wb"), h = hints($("textarea", box).value, box.dataset.mail || /mail/i.test($("p", box).textContent)); $("[data-out]", box).innerHTML = `<div class="tip">${h.length ? h.map((x) => `<p>${esc(x)}</p>`).join("") : "<p>No typical mistakes found.</p>"}</div>`; }
  else if ("print" in d) window.print();
});
$("#v").addEventListener("input", (e) => {
  const t = e.target, n = +location.hash.split("/")[1];
  if (t.dataset.ans) { S.ans[t.dataset.ans] = { v: t.value }; save(); return; }
  if (t.dataset.m) { M(n).a[t.dataset.m] = t.value; save(); } else if (t.dataset.draft) { (S.texts[t.dataset.draft] = S.texts[t.dataset.draft] || {}).draft = t.value; save(); } else return;
  if (t.tagName === "TEXTAREA") $("[data-count]", t.closest(".card")).textContent = words(t.value) + " words";
});
$("#v").addEventListener("change", (e) => { const t = e.target; if (t.dataset.self) { const [n, i] = t.dataset.self.split("/"), m = M(+n); m.self = MAILQ.map((_, j) => (j === +i ? t.checked : !!(m.self || [])[j])); save(); $("#selfsum").innerHTML = `<b>${m.self.filter(Boolean).length * 2} of 10 points</b>`; return; } if (!t.dataset.tt) return; const [i, k] = t.dataset.tt.split("/"); if (!t.value) return; S.tt[i][k] = t.value; save(); const y = scrollY; render(); scrollTo(0, y); });
