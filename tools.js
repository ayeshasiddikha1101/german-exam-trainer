"use strict";
// ---- helpers for exercises: saved answers, explanations of mistakes, role play
const RULES = [["w", "like English v", "wann, wo"], ["v", "like f", "vier, von"], ["z", "ts", "zehn, Zeit"], ["s + vowel", "like z in zoo", "sie, sagen"], ["ß, ss", "sharp s", "heißen, Straße"], ["sch", "sh", "Schicht, schnell"], ["st, sp at the start", "sht, shp", "Stelle, sprechen"], ["ch after i, e", "soft, like a whispered y", "ich, nicht"], ["ch after a, o, u", "rough, in the throat", "auch, machen"], ["ei", "eye", "mein, arbeiten"], ["ie", "ee", "Sie, vier"], ["eu, äu", "oy", "neun, Häuser"], ["ä", "e in bed", "spät, Verkäufer"], ["ö", "say e, round your lips", "schön, können"], ["ü", "say ee, round your lips", "fünf, müssen"], ["h after a vowel", "silent, vowel is long", "Uhr, zehn"], ["-ig at the end", "like ich", "richtig, wichtig"], ["d, b, g at the end", "t, p, k", "und, gelb, Tag"]];
// ---- answers are kept, so nothing disappears when you leave a page
const field = (key, label, big) => `<input type="text" data-ans="${esc(key)}" value="${esc((S.ans[key] || {}).v || "")}" aria-label="${label}" lang="de" spellcheck="false" autocomplete="off">`;
const result = (key, right) => { const x = S.ans[key]; return !x || x.ok === undefined ? "" : x.ok ? `<span class="good">Richtig</span>` : `<span class="wrong">→ ${esc(right)}</span>${explain(x.v, right).map((m) => `<span class="why">${esc(m)}</span>`).join("")}`; };
const choices = (key, opts, right) => { const v = (S.ans[key] || {}).v; return `<div class="row">${(/^(Richtig|Falsch|der)$/.test(opts[0]) ? (opts[0] === "Falsch" ? [...opts].reverse() : opts) : shuffle(opts)).map((o) => `<button data-mc="${o === right ? 1 : 0}" class="${v === undefined ? "" : o === right ? "ok" : o === v ? "no" : ""}">${esc(o)}</button>`).join("")}</div>`; };
function round(k, ok, n) { const [h, d] = location.hash.slice(1).split("/"); if (h !== "page") return; const r = (S.rounds[d] = S.rounds[d] || {}); r[k] = [((r[k] || [0])[0]) + 1, ok, n]; }
const roundsOf = (n, k) => { const r = (S.rounds[n] || {})[k]; return r ? `<p class="good">Done: ${r[0]} ${r[0] === 1 ? "round" : "rounds"}${k === "speak" ? "" : `, last one ${r[1]} of ${r[2]}`}</p>` : ""; };
// Says what kind of mistake it is
const dist = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; };
const ART = "der die das den dem des ein eine einen einem einer kein keine keinen keinem mein meine meinen meinem meiner ihr ihre ihren ihrem ihrer sein seine seinen seinem".split(" "), PREP = "in im an am auf mit bei zu zum zur nach von vom aus für um ab seit bis ins".split(" ");
function explain(typed, right) {
  const a = norm(typed || "").split(" ").filter(Boolean), b = norm(right).split(" "), out = []; if (!a.length) return out;
  const miss = b.filter((w) => !a.includes(w)), extra = a.filter((w) => !b.includes(w));
  if (!miss.length && !extra.length && a.length === b.length) return [/\b(weil|dass|wenn|ob)\b/i.test(right) ? "All words are right, only the order is wrong. After weil, dass, wenn and ob the verb goes to the end." : /\?\s*$/.test(right) ? "All words are right, only the order is wrong. In a question the verb comes first, or right after the question word." : "All words are right, only the order is wrong. In a normal sentence the verb is in place 2."];
  for (const w of miss) {
    const near = extra.filter((x) => !(ART.includes(x) !== ART.includes(w))).sort((x, y) => dist(x, w) - dist(y, w))[0], plain = (s) => s.replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u");
    if (ART.includes(w)) { const x = extra.find((y) => ART.includes(y)); out.push(x ? `Article: "${w}", not "${x}". Look at the noun (der, die, das) and its job in the sentence.` : `The word "${w}" is missing.`); if (x) extra.splice(extra.indexOf(x), 1); }
    else if (PREP.includes(w)) { const x = extra.find((y) => PREP.includes(y)); out.push(x ? `Preposition: "${w}", not "${x}". Learn it together with the phrase.` : `The word "${w}" is missing.`); if (x) extra.splice(extra.indexOf(x), 1); }
    else if (near && plain(near) === plain(w)) { out.push(`Umlaut: "${w}", not "${near}". The dots change the sound.`); extra.splice(extra.indexOf(near), 1); }
    else if (near && near.slice(0, 3) === w.slice(0, 3) && dist(near.replace(/(e|st|t|en|n)$/, ""), w.replace(/(e|st|t|en|n)$/, "")) === 0) { out.push(`Ending: "${w}", not "${near}". For verbs: ich -e, du -st, er/sie -t, wir/Sie -en.`); extra.splice(extra.indexOf(near), 1); }
    else if (near && dist(near, w) <= Math.max(1, Math.floor(w.length / 3))) { out.push(`Spelling: "${w}", not "${near}".`); extra.splice(extra.indexOf(near), 1); }
    else out.push(b.length === 1 ? "Another word is needed here. Look at the lesson once more." : `The word "${w}" is missing.`);
  }
  if (extra.length && b.length > 1) out.push(`Not needed here: ${extra.map((x) => `"${x}"`).join(", ")}.`);
  return [...new Set(out)].slice(0, 4);
}
const gapRow = (x, key) => { const [a, b] = x[0].split("___"); return `<div class="row gap" data-gap="${esc(x[1])}" data-k="${key}">${esc(a)}${field(key, "missing word")}${esc(b)}<div class="res">${result(key, x[1])}</div></div>`; };
const checkBtn = `<div class="row"><button class="main" data-checkex>Check my answers</button><button data-retry>Empty the fields and try again</button></div><p class="mute small">Your answers are saved. You see them again when you come back.</p>`;
const dueCards = (ls) => ls.flatMap((l) => l.W).filter((w) => { const c = S.cards[w[0]]; return !c || c[1] <= today(); });
const secsPick = () => `<label>Time <select id="secs">${[12, 8, 5, 3].map((n) => `<option ${n === S.secs ? "selected" : ""}>${n}</option>`).join("")}</select> s</label>`;
// ---- role play: the computer is person A, the user is person B
function playRole(l) {
  let i = 0; const g = $("#game"), log = [];
  const next = async () => {
    stopAll(); const x = l.D[i];
    if (!x) { round("speak", 1, 1); save(); g.innerHTML = `<div class="card">${log.join("")}<p class="big">Geschafft!</p><p>Do it again until you don't need the answers.</p><button class="main" data-role="${l.n - 1}">Again</button></div>`; g.onclick = null; return; }
    if (x.who === "A") { log.push(`<div class="say-l"><p>${sb(x.de)}${esc(x.de)}</p></div>`); i++; if (l.D[i]) { draw(l.D[i]); } else return next(); const me = turn; await say(x.de, S.rate, 0.9); if (me !== turn) return; if (l.D[i].who === "A") next(); return; }
    draw(x);
  };
  const draw = (x) => {
    g.innerHTML = `<div class="card">${log.slice(-3).join("")}${x.who === "B" ? `<div class="say-r"><p class="mute">Say in German:</p><p class="big">${esc(x.en)}</p><p id="sol" class="hide">${sb(x.de)}<b>${esc(x.de)}</b></p></div><div class="row"><button data-ro="mic">Speak</button><button data-ro="show">Show answer</button><button class="main" data-ro="next">Next</button></div><p id="mo"></p>` : ""}</div>`;
    g.scrollIntoView({ block: "center" });
    g.onclick = (e) => { const k = e.target.dataset.ro; if (k === "mic") { quiet(); listen($("#mo"), x.de); } else if (k === "show") { $("#sol").classList.remove("hide"); quiet(); say(x.de, S.rate, 1.15); } else if (k === "next") { log.push(`<div class="say-r"><p>${esc(x.de)}</p></div>`); i++; next(); } };
  };
  next();
}
