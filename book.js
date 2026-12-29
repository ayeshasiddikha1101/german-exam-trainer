"use strict";
// ---- the workbook part of each lesson, grammar overview, verb table, word list
const PLURAL = ["die Haare", "die Schuhe", "die Schmerzen", "die Nebenkosten"];
// Parts of the workbook for lesson number i (0 = first lesson). ok: how the answer is checked.
function wbOf(i) {
  const l = LESSONS[i], b = BOOKX[i], nouns = l.W.filter((w) => /^(der|die|das) [A-ZÄÖÜ]\S+$/.test(w[0]) && !PLURAL.includes(w[0])).slice(0, 6), rest = l.W.filter((w) => !nouns.includes(w)).slice(0, 6), k = (p, j) => `b${i}.${p}${j}`;
  return { art: nouns.map((w, j) => ({ k: k("a", j), w, de: w[0].slice(4), r: w[0].slice(0, 3) })), word: rest.map((w, j) => ({ k: k("w", j), q: w[1], r: w[0] })), gap: b.g.map((x, j) => ({ k: k("g", j), x })), fix: b.f.map((x, j) => ({ k: k("f", j), q: x[0], r: x[1] })), build: b.b.map((x, j) => ({ k: k("b", j), q: x[0], r: x[1] })) };
}
const wbAll = (i) => { const w = wbOf(i); return [...w.art, ...w.word, ...w.gap, ...w.fix, ...w.build]; };
const wbScore = (i) => { const all = wbAll(i).map((x) => S.ans[x.k]).filter((a) => a && a.ok !== undefined); return { seen: all.length, ok: all.filter((a) => a.ok).length, max: wbAll(i).length }; };
const lineRow = (x) => `<div class="dic" data-order="${esc(x.r)}" data-k="${x.k}"><p><b>${esc(x.q)}</b></p>${field(x.k, "Your answer")}<div class="res">${result(x.k, x.r)}</div></div>`;
const gramCard = (g, open) => `<details class="card gr" ${open ? "open" : ""}><summary><b>${esc(g.t)}</b></summary>${g.head ? `<div class="scr"><table><tr>${g.head.map((x) => `<th>${esc(x)}</th>`).join("")}</tr>${g.rows.map((r) => `<tr>${r.map((x, j) => `<td>${j ? esc(x) : `<b>${esc(x)}</b>`}</td>`).join("")}</tr>`).join("")}</table></div>` : ""}${g.notes.map((x) => `<p>${esc(x)}</p>`).join("")}</details>`;
Object.assign(P, {
  grammar() {
    return `<h1>A1 grammar overview</h1><p>Short tables to look things up. The explanations are in the lessons.</p>${["A1.1", "A1.2"].map((lv) => `<h2>${lv}</h2>${GRAM.filter((g) => g.lv === lv).map((g) => gramCard(g)).join("")}`).join("")}`;
  },
  verbs() {
    return `<h1>Verb table</h1><p>Verbs with special forms in A1. Learn five a day: say the word, then both forms aloud.</p><div class="card scr"><table><tr><th>Verb</th><th>er / sie</th><th>Past</th></tr>${VERBS.map((v) => `<tr><td>${sb(`${v[0]}. Er ${v[2]}. Er ${v[3]}.`)}<b>${v[0]}</b><br><span class="mute small">${esc(v[1])}</span></td><td>${v[2]}</td><td>${v[3]}</td></tr>`).join("")}</table></div>`;
  },
  wordlist() {
    return `<h1>A1 word list</h1><p>${new Set(LESSONS.slice(24).flatMap((l) => l.W.map((w) => w[0]))).size} words, lesson by lesson. Cover one side and say the other.</p>${MODS.map((M) => `<h2>Modul ${M.m + 1}: ${M.t}</h2>${M.ls.map((i) => `<details class="card gr"><summary><b>${LESSONS[i].no}. ${esc(LESSONS[i].t)}</b></summary>${LESSONS[i].W.map((x, j) => `<div class="line">${sb(x[0])}<span class="pic">${PIC[i][j]}</span><span><b>${esc(x[0])}</b><br><span class="mute">${esc(x[1])}</span></span></div>`).join("")}</details>`).join("")}`).join("")}`;
  },
});
