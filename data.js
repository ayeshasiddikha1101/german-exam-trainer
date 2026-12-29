// Turns the lesson texts into data, and puts them in the order of the book: 8 modules, lessons 1 to 24.
(function (g) {
  const cut = (s, d = "|") => s.split(d).map((x) => x.trim());
  const L = g.RAW.split(/^@L /m).slice(1).map((block) => {
    const nl = block.indexOf("\n"), [t, goal] = cut(block.slice(0, nl)), o = { t, goal, E: [], X: [], O: [], D: [], Q: [], R: [], W: [], G: "" };
    for (const part of block.slice(nl + 1).split(/^@/m).slice(1)) {
      const k = part[0], lines = part.slice(1).split("\n").map((x) => x.trim()).filter(Boolean);
      if (k === "G") o.G = lines.map((l) => "<p>" + l + "</p>").join("");
      else if (k === "T") o.tip = lines.join(" ");
      else if (k === "D") { o.dt = lines[0]; o.D = lines.slice(1).map((l) => { const [de, en] = cut(l); return { who: de[0], de: de.slice(2).trim(), en }; }); }
      else o[k] = lines.map((l) => cut(l));
    }
    return o;
  });
  g.RAWX.split(/^@L\s*$/m).slice(1).forEach((block, i) => {
    const o = { N: [], F: [] };
    for (const part of block.split(/^@/m).slice(1)) {
      const k = part[0], lines = part.slice(1).split("\n").map((x) => x.trim()).filter(Boolean);
      if (k === "N") o.N = lines; else if (k === "F") o.F = lines.map((l) => cut(l)); else o[{ T: "text", W: "write", M: "model" }[k]] = lines.join(" ");
    }
    Object.assign(L[i], o);
  });
  // The first 24 places are empty: saved answers are stored under the place of a lesson, so a place never changes.
  const none = () => ({ t: "", goal: "", E: [], X: [], O: [], D: [], Q: [], R: [], W: [], N: [], F: [], G: "" });
  g.LESSONS = [...Array.from({ length: 24 }, none), ...L]; g.LESSONS.forEach((l, i) => { l.n = i + 1; });
  // Saved numbers of the units, also fixed: place of the lesson -> number
  const NO = {}; [[24, 29, 5], [29, 35, 5], [34, 41, 3], [37, 45, 5], [42, 51, 5], [47, 57, 2]].forEach(([i, n, c]) => { for (let j = 0; j < c; j++) NO[i + j] = n + j; });
  g.DAYS = []; g.ORDER = [];
  // The modules: title, places of the lessons in book order
  g.MODS = [["Ich und du", [24, 25, 26]], ["Dinge und Technik", [27, 30, 34]], ["Freizeit und Essen", [33, 31, 28, 29]], ["Unterwegs im Alltag", [35, 32, 36]], ["Stadt und Wohnen", [47, 39, 38]], ["Termine, Pläne, Gesundheit", [40, 48, 37]], ["Zusammen leben", [41, 43, 42]], ["Mode, Wetter, Feste", [44, 45, 46]]].map(([t, ls], m) => ({ t, ls, m, n: 60 + m, lv: m < 4 ? "A1.1" : "A1.2" }));
  let no = 0;
  g.MODS.forEach((M) => {
    M.ls.forEach((i) => { const b = i === 29; if (!b) no++; g.LESSONS[i].no = i === 28 ? "9A" : b ? "9B" : String(no); g.LESSONS[i].mod = M.m; g.DAYS[NO[i] - 1] = { lesson: i, mod: M.m }; g.ORDER.push(NO[i]); });
    g.DAYS[M.n - 1] = { end: M.m, mod: M.m, ls: M.ls.map((i) => g.LESSONS[i]) }; g.ORDER.push(M.n);
  });
})(window);
