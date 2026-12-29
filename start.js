"use strict";
// ---- which page is open, clicks, keys
let lastNo = -1;
function render() {
  stopAll(); clearInterval(mockClock); const [h, a, b, c] = location.hash.slice(1).split("/"), n = +a, inPage = h === "page" && ORDER.includes(n), inMock = h === "mock" && !!MOCKS[n - 1] && b in SEC, k = inPage ? "page" : P[h] && h !== "page" ? h : "today", v = $("#v"); unit();
  const step = inPage ? (stepsOf(n).includes(b) ? b : nextStep(n)) : "", no = inPage ? pageNo(n, step) : -1;
  if (inPage && S.last !== `${n}/${step}`) { S.last = `${n}/${step}`; save(); }
  v.innerHTML = inPage ? P.page(n, step) : inMock ? P.mock(n, b) : k === "mock" ? P.mock(0) : P[k](n, a, b, c); if (inMock) mockTimer(n, b); document.body.classList.toggle("player", inPage || inMock || k === "sim" || k === "task" || (k === "day" && !!$(".ph"))); document.body.classList.toggle("wide", k === "official");
  if (inPage && no !== lastNo) { const s = $(".sheet"); s.classList.add(no > lastNo ? "fwd" : "bwd"); } lastNo = no;
  $$("header a").forEach((x) => x.classList.toggle("on", x.hash === "#" + ({ today: "today", day: "today", book: "book", progress: "progress", exam: "exam", skill: "exam", task: "exam", sentences: "exam", life: "exam", things: "exam", mock: "exam", official: "exam", sim: "exam", tests: "exam" }[k] || "more")));
  if ($('[data-auto="cards"]')) playCards(inPage ? MODS[DAYS[n - 1].end].ls.map((i) => LESSONS[i]) : upTo()); const now = $(".bars .now"); if (now) now.scrollIntoView({ block: "nearest", inline: "center" }); window.scrollTo(0, 0); afterRender(k);
}
const go = (h) => { if (location.hash === h) render(); else location.hash = h; };
const replySet = () => { const [h, a] = location.hash.slice(1).split("/"), n = +a; if (h === "page") { const now = LESSONS[DAYS[n - 1].lesson].R, old = learned(n).flatMap((l) => l.R); return shuffle([...now, ...Coach.pick(old, 4)]); } return Coach.pick(upTo().flatMap((l) => l.R), 15); };
$("#v").addEventListener("click", async (e) => {
  const tw = e.target.closest("[data-tw]"); if (tw) { const w = tw.textContent.replace(/[^\p{L}-]/gu, ""), t = lookUp(w); $$(".tw.on").forEach((x) => x.classList.remove("on")); tw.classList.add("on"); $("#gl").innerHTML = t ? `<b>${esc(w)}</b>${t[0].toLowerCase() === w.toLowerCase() ? "" : " → " + esc(t[0])} = ${esc(t[1])}` : `<b>${esc(w)}</b>`; quiet(); say(w); return; }
  const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.href) go(d.href);
  else if (d.next) { const [a, k] = d.next.split("/"), n = +a, st = stepsOf(n); (S.steps[n] = S.steps[n] || {})[k] = 1; S.events.push([Date.now(), "t" + n + "." + k, 1]); if (k === st[st.length - 1] && pos(n) >= pos(unit())) S.day = ORDER.slice(pos(n) + 1).find((x) => !isDone(x)) || firstOpen(); save(); goNext(n, k); }
  else if (d.dia) playDia(dlg(d.dia), b.closest(".dlgc")); else if ("stop" in d) { quiet(); $$(".bub.on").forEach((x) => x.classList.remove("on")); }
  else if (d.line) { const x = dlg(d.id).D[+d.line]; quiet(); b.classList.add("show"); say(x.de, S.rate, x.who === "B" ? 1.15 : 0.9); }
  else if (d.first) sayAll(LESSONS[+d.first].D.slice(0, 2), S.rate);
  else if (d.flip) { const c = $(".dlg", b.closest(".dlgc")), on = c.classList.toggle(d.flip); b.setAttribute("aria-pressed", on); b.textContent = (on ? "Hide " : "Show ") + (d.flip === "txt" ? "text" : "English"); }
  else if (d.pic) { const [i, j] = d.pic.split("/"); b.classList.toggle("up"); quiet(); say(LESSONS[+i].W[+j][0]); }
  else if (d.pics) playPics(+d.pics); else if (d.memory) playMemory(+d.memory);
  else if (d.allwords) sayAll(LESSONS[+d.allwords].W.map((w) => ({ de: w[0] })), S.rate); else if (d.role) playRole(LESSONS[+d.role]);
  else if ("tile" in d) { const o = b.closest(".ord"), f = $("input", o); f.value = (f.value.trim() + " " + b.textContent).trim(); b.disabled = true; f.dispatchEvent(new Event("input", { bubbles: true })); }
  else if ("untile" in d) { const o = b.closest(".ord"), f = $("input", o); f.value = ""; $$("[data-tile]", o).forEach((x) => { x.disabled = false; }); $(".res", o).innerHTML = ""; f.dispatchEvent(new Event("input", { bubbles: true })); }
  else if (d.mark) { S.marks[d.mark] = S.marks[d.mark] ? 0 : 1; b.classList.toggle("on", !!S.marks[d.mark]); b.setAttribute("aria-pressed", !!S.marks[d.mark]); save(); }
  else if (d.note) { const x = $(".nt"); x.classList.toggle("hide"); if (!x.classList.contains("hide")) $("textarea", x).focus(); }
  else if (d.can) { const [k, j] = d.can.split("/"); S.can[k] = +j; $$("button", b.parentNode).forEach((x) => x.classList.toggle("on", x === b)); save(); }
  else if (d.cover) { $$(".cov").forEach((x) => { x.classList.toggle("no" + d.cover); }); b.classList.toggle("on"); }
  else if (d.newmix) { for (const k of Object.keys(S.ans)) if (k.startsWith(`g${d.newmix}.`)) S.ans[k] = { v: "" }; S.rev[d.newmix] = null; render(); save(); }
  else if (d.test) { const m = +d.test, all = testAll(m), v = (x) => (S.ans[x.k] || {}).v || "", miss = all.filter((x) => !v(x).trim()).length; if (miss && !confirm(`${miss} answers are empty. Hand in anyway?`)) return; let ok = 0; for (const x of all) { const r = norm(v(x)) === norm(x.r); if (r) ok++; if (v(x)) { S.ans[x.k] = { v: v(x), ok: r }; Coach.note(x.k, r); } } S.tests["m" + m] = { ok, max: all.length, date: Coach.date() }; save(); render(); }
  else if (d.retest) { const m = +d.retest; for (const x of testAll(m)) S.ans[x.k] = { v: "" }; S.tests["m" + m] = { ...S.tests["m" + m], open: 1 }; save(); render(); }
  else if (d.mc) { const m = b.closest(".mc"), s = m.dataset.s; if (S.ans[s] && S.ans[s].ok !== undefined) return; const ok = d.mc === "1"; S.ans[s] = { v: b.textContent, ok }; Coach.note(m.dataset.k, ok); save(); b.classList.add(ok ? "ok" : "no"); if (!ok) $('[data-mc="1"]', b.parentNode).classList.add("ok"); }
  else if (d.mic) { quiet(); listen($("#" + d.out), d.mic); }
  else if ("checkex" in d) { $$("[data-gap],[data-order]", b.closest(".card")).forEach((x) => { const w = x.dataset.gap || x.dataset.order, k = x.dataset.k, v = $("input", x).value; if (!v.trim()) { $(".res", x).textContent = "Fill this in."; return; } const a = S.ans[k] || {}; if (a.ok === undefined) { const ok = norm(v) === norm(w); S.ans[k] = { v, ok }; Coach.note(k, ok); } $(".res", x).innerHTML = result(k, w); }); save(); }
  else if ("retry" in d) { const c = b.closest(".card"); $$("[data-ans]", c).forEach((x) => { S.ans[x.dataset.ans] = { v: "" }; x.value = ""; }); $$(".res", c).forEach((x) => { x.innerHTML = ""; }); $$("[data-tile]", c).forEach((x) => { x.disabled = false; }); save(); }
  else if ("reply" in d) playReplies(/^#(skill|day)/.test(location.hash) ? Coach.pick(fastList(LVN()), 10) : replySet());
  else if ("prompt" in d) { try { await navigator.clipboard.writeText(partnerText()); b.textContent = "Copied"; } catch (x) { prompt("Copy this text:", partnerText()); } }
  else if ("reset" in d) { if (prompt("This clears your whole learning record. Type DELETE to do it.") === "DELETE") { clearTimeout(sendT); const z = { v: 3, day: 1, saved: Date.now() }; localStorage.setItem("german", JSON.stringify(z)); fetch("progress", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(z) }).finally(() => location.reload()); } }
});
$("#v").addEventListener("input", (e) => { const t = e.target; if (t.dataset.notes) { S.notes[t.dataset.notes] = t.value; $("[data-note]").classList.toggle("on", !!t.value); save(); } });
// Turn the page: arrow keys and swipe
const turnPage = (f) => { const x = $(f ? ".foot .next" : ".foot button"); if (x && location.hash.startsWith("#page")) x.click(); };
addEventListener("keydown", (e) => { if (e.altKey || e.ctrlKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test((document.activeElement || {}).tagName)) return; if (e.key === "ArrowRight") turnPage(true); else if (e.key === "ArrowLeft") turnPage(false); });
let tx = null; addEventListener("touchstart", (e) => { tx = e.target.closest(".scr,.bars,input,textarea,select") ? null : [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
addEventListener("touchend", (e) => { if (!tx) return; const dx = e.changedTouches[0].clientX - tx[0], dy = e.changedTouches[0].clientY - tx[1]; tx = null; if (Math.abs(dx) > 90 && Math.abs(dy) < 50) turnPage(dx < 0); }, { passive: true });
addEventListener("hashchange", render); render();
