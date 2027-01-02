// 화면 검사: 모든 화면을 여러 폭과 글자 크기로 열어 오류, 옆으로 넘침, 가려진 상대 말을 찾는다
// 실행: node android/smoke.js  (Playwright와 Chromium 필요. 1분 안에 끝난다)
const { chromium } = require("playwright"), path = require("path"), URL = "file://" + path.join(__dirname, "..", "index.html") + "#";
const SND = `window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,"speechSynthesis",{value:{getVoices:()=>[{name:"a",lang:"en-US",localService:true}],cancel(){},speak(u){setTimeout(()=>{u.onstart?.();u.onend?.()},10)}}})`;
const VIEWS = ["today", "review", "words", "voc", "phr", "vt", "play", "exam", "more", "log", "w-hello", "g-hello", "q-hello", "w-hello-1", "w-v1", "w-v501", "w-v501-1", "flash-v501", "w-toa", "pron", "pron-rl", "verb", "num", "pron-verba", "pron-verba-1", "pron-numa-1", "pron-numf-3", "pron-linkb", "pron-rl-1", "pron-dh-2", "pron-fp-3", "pron-linka-1", "pron-linkb-2"], KIDV = ["today", "play", "review", "more", "log", "flash", "w-kidzoo", "s-kidice"], GAMES = ["pair", "listen", "spell", "speed", "gram", "reply", "sent", "dict"];
(async () => {
  const b = await chromium.launch(), bad = [];
  const one = async (w, h, size, dark) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, colorScheme: dark ? "dark" : "light" }), p = await c.newPage(), n = `${w}px 글자${size}`;
    p.setDefaultTimeout(5000); p.on("pageerror", e => bad.push(`${n}: ${e.message}`)); await p.addInitScript(SND); await p.addInitScript(s => { localStorage["english-v1"] ||= JSON.stringify({ opt: { size: s } }); }, size);
    const wide = async v => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 0) bad.push(`${n} ${v}: 옆으로 ${x}px 넘침`); const cut = await p.evaluate(() => [...document.querySelectorAll("#app button, #app .steps a, #news button")].filter(b => { if (!b.offsetWidth || b.closest(".road,.wkb")) return false; const r = document.createRange(); r.selectNodeContents(b); const z = b.getBoundingClientRect(); return [...r.getClientRects()].some(q => q.width > 1 && (q.right > z.right + 1 || q.left < z.left - 1)); }).map(b => b.textContent.trim().slice(0, 20))); if (cut.length) bad.push(`${n} ${v}: 글자가 버튼 밖으로 나감 (${[...new Set(cut)].join(", ")})`);
      if (!(await p.textContent("#app")).trim()) bad.push(`${n} ${v}: 빈 화면`); };
    for (const v of VIEWS) { await p.goto(URL + v); await p.waitForTimeout(60); await wide(v); }
    for (const part of [0, 5]) for (const g of GAMES) { await p.goto(URL + "more"); await p.goto(URL + "play"); await p.click(`[data-part="${part}"]`); await p.click(`[data-game=${g}]`); await p.waitForTimeout(60); await wide("게임 " + g); if (!await p.$("[data-gq]")) bad.push(`${n} 게임 ${g}: 시작되지 않음`); }
    for (const x of ["exam1", "opic1"]) { await p.goto(URL + "more"); await p.goto(URL + "exam"); await p.click(`[data-xk="${x[0] === "o" ? "o" : "t"}"]`); await p.evaluate(k => { const b = document.createElement("button"); b.dataset.x = k; document.querySelector("#app").append(b); b.click(); }, x); await p.waitForTimeout(60); await wide("시험 준비 " + x); await p.click(".xgo .main"); await p.waitForTimeout(150); await wide("시험 " + x); }
    await p.goto(URL + "more"); await p.click("[data-a=news]"); await p.waitForTimeout(60); await wide("바뀐 내용"); const nw = await p.evaluate(() => { const d = document.querySelector("#news"), r = d.getBoundingClientRect(), f = d.querySelector(".nwf .main").getBoundingClientRect(); return d.open && r.top >= 0 && f.bottom <= innerHeight; }); if (!nw) bad.push(`${n} 바뀐 내용 창이 화면 밖으로 나감`); await p.click(".nwf .main");
    for (const id of ["hello", "cafe"]) { await p.goto(URL + "s-" + id); for (const m of ["follow", "pick", "self"]) { await p.click(`[data-m=${m}]`); await p.waitForTimeout(250); await wide("회화 " + m);
      const g = await p.evaluate(() => { const m = [...document.querySelectorAll(".talk .msg")].at(-1), t = document.querySelector(".turn"); return m && t ? m.getBoundingClientRect().bottom - (getComputedStyle(t).position === "fixed" ? innerHeight : t.getBoundingClientRect().top) : 0; }); if (g > 0) bad.push(`${n} 회화 ${id} ${m}: 상대 말이 ${Math.round(g)}px 가려짐`); } }
    await p.goto(URL + "more"); await p.click('[data-kid="1"]'); await p.waitForTimeout(60); for (const v of KIDV) { await p.goto(URL + v); await p.waitForTimeout(60); await wide("어린이 " + v); } await p.goto(URL + "exam"); await p.waitForTimeout(60); if (!await p.$(".kg")) bad.push(`${n}: 어린이 화면에서 시험이 열림`);
    await c.close();
  };
  await Promise.all([one(360, 640, 1), one(390, 844, 3), one(320, 568, 1, true), one(1180, 820, 1), one(820, 1180, 2), one(844, 390, 1)]);
  console.log(bad.length ? "화면 검사에서 찾은 문제:\n- " + bad.join("\n- ") : "화면 검사 통과"); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log("화면 검사 실패: " + e.message); process.exit(1); });
