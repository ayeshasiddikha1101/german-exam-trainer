"use strict";
// The learning record and the coach that shapes each day from it. Nothing leaves this PC.
// S.items[key] = [tries, right, box, last day]; box 0 = weak, comes back first. S.events = [time, key, 1/0].
// Keys: r = quick reply, l = local German (first version), x/o = exercises, q = dialogue question, w = word, h = word by ear, y/z = worksheet, c = exercise from a correction, b = workbook, i = opening page, d = picture dictionary, m = magazine, e = exam training, T = module test, p = sentence pattern, j = exam listening, fn = exam reading, rs = exam speaking, t = step or homework; then lesson.item
LESSONS.forEach((l, i) => l.R.forEach((r, j) => { r.k = `r${i}.${j}`; }));
const Coach = {
  S: null,
  dayNo() { const d = new Date(); return Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); },
  date() { const d = new Date(); return new Date(d - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10); },
  note(k, ok) {
    const S = this.S, t = this.dayNo(), it = S.items[k] || [0, 0, null, 0];
    it[0]++; if (ok) it[1]++;
    // Right again on the same day as a mistake doesn't count yet: it must be right on another day.
    if (!ok) it[2] = 0; else if (it[2] === null) it[2] = 1; else if (it[3] !== t) it[2] = Math.min(6, it[2] + 1);
    it[3] = t; S.items[k] = it; S.events.push([Date.now(), k, ok ? 1 : 0]);
    if (S.events.length > 20000) S.events = S.events.slice(-20000);
  },
  weakItem(k) { const i = this.S.items[k]; return !!i && i[2] === 0; },
  // Up to 60 % weak ones, then new ones, then the ones not seen for longest.
  pick(list, n) {
    const mix = (a) => a.map((x) => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map((x) => x[1]);
    const weak = mix(list.filter((x) => this.weakItem(x.k))), fresh = mix(list.filter((x) => !this.S.items[x.k]));
    const old = list.filter((x) => this.S.items[x.k] && !this.weakItem(x.k)).sort((a, b) => this.S.items[a.k][3] - this.S.items[b.k][3]);
    const first = weak.slice(0, Math.ceil(n * 0.6));
    return mix([...first, ...fresh, ...old, ...weak.slice(first.length)].slice(0, n));
  },
  SKILLS: { listening: ["Understanding spoken German", "lqhyie", "dialogue"], speaking: ["Answering in time", "r", "reply"], reading: ["Reading", "f", "read"], grammar: ["Grammar and sentences", "xozcbTp", "grammar"], words: ["Words", "wd", "words"] },
  stats(from, to = Infinity) {
    const out = {};
    for (const [s, [, keys]] of Object.entries(this.SKILLS)) { const e = this.S.events.filter((x) => x[0] >= from && x[0] < to && keys.includes(x[1][0])); out[s] = { n: e.length, p: e.length ? e.reduce((a, x) => a + x[2], 0) / e.length : null }; }
    return out;
  },
  lesson(i) {
    let seen = 0, good = 0;
    for (const [k, v] of Object.entries(this.S.items)) if ("xoqr".includes(k[0]) && +k.slice(1).split(".")[0] === i) { seen++; if (v[2] > 0) good++; }
    return { seen, p: seen ? good / seen : null };
  },
  plan() {
    const st = this.stats(Date.now() - 7 * 864e5), known = Object.entries(st).filter(([, v]) => v.n >= 10).sort((a, b) => a[1].p - b[1].p);
    const weak = known.length && known[0][1].p < 0.8 ? known[0][0] : null, last = known[known.length - 1];
    const strong = known.length > 1 && last[0] !== weak && last[1].p >= 0.85 ? last[0] : null;
    const lessons = LESSONS.map((l, i) => ({ i, ...this.lesson(i) })).filter((x) => x.seen >= 6 && x.p < 0.7).sort((a, b) => a.p - b.p).slice(0, 2);
    return { st, weak, strong, lessons, shift: { ...(weak ? { [this.SKILLS[weak][2]]: 15 } : {}), ...(weak && strong ? { [this.SKILLS[strong][2]]: -15 } : {}) } };
  },
  // After a round: change the speed (listening) or the time to answer (speaking) when it's too easy or too hard.
  level(kind, ok, n) {
    if (n < 6) return "";
    const S = this.S, p = ok / n, up = p >= 0.85, down = p < 0.5; if (!up && !down) return "The level stays the same: this is the right difficulty.";
    if (kind === "l") { const r = [0.65, 0.85, 1, 1.2], names = ["slow", "normal for learners", "natural", "fast"], i = Math.max(0, Math.min(3, r.indexOf(S.rate) + (up ? 1 : -1))); if (r[i] === S.rate) return ""; S.rate = r[i]; return up ? `Strong. Next round is faster: ${names[i]}.` : `That was hard. Next round is slower: ${names[i]}.`; }
    const t = [12, 8, 5, 3], i = Math.max(0, Math.min(3, t.indexOf(S.secs) + (up ? 1 : -1))); if (t[i] === S.secs) return ""; S.secs = t[i]; return up ? `Strong. Next time you get ${t[i]} seconds.` : `Next time you get ${t[i]} seconds, so you can finish your sentence.`;
  },
  dayMin(d) { return (this.S.mins[d] || 0) + (this.S.screen[d] || 0); },
  hours() { return [...new Set([...Object.keys(this.S.mins), ...Object.keys(this.S.screen)])].reduce((n, d) => n + this.dayMin(d), 0) / 60; },
};
