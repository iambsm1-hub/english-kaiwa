// 화면 검사: 모든 화면을 여러 폭과 글자 크기로 열어 오류, 옆으로 넘침, 가려진 상대 말을 찾는다
// 실행: node android/smoke.js  (Playwright와 Chromium 필요. 1분 안에 끝난다)
const { chromium } = require("playwright"), path = require("path"), URL = "file://" + path.join(__dirname, "..", "index.html") + "#";
const SND = `window.SpeechSynthesisUtterance=function(t){this.text=t};Object.defineProperty(window,"speechSynthesis",{value:{getVoices:()=>[{name:"a",lang:"en-US",localService:true}],cancel(){},speak(u){setTimeout(()=>{u.onstart?.();u.onend?.()},10)}}})`;
const VIEWS = ["today", "review", "words", "voc", "phr", "vt", "play", "exam", "more", "w-hello", "g-hello", "q-hello", "w-hello-1", "w-v1", "w-v501", "w-v501-1", "flash-v501", "w-toa"], GAMES = ["pair", "listen", "spell", "speed", "gram", "reply", "sent", "dict"];
(async () => {
  const b = await chromium.launch(), bad = [];
  const one = async (w, h, size, dark) => {
    const c = await b.newContext({ viewport: { width: w, height: h }, colorScheme: dark ? "dark" : "light" }), p = await c.newPage(), n = `${w}px 글자${size}`;
    p.setDefaultTimeout(5000); p.on("pageerror", e => bad.push(`${n}: ${e.message}`)); await p.addInitScript(SND); await p.addInitScript(s => { localStorage["english-v1"] ||= JSON.stringify({ opt: { size: s } }); }, size);
    const wide = async v => { const x = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (x > 0) bad.push(`${n} ${v}: 옆으로 ${x}px 넘침`); if (!(await p.textContent("#app")).trim()) bad.push(`${n} ${v}: 빈 화면`); };
    for (const v of VIEWS) { await p.goto(URL + v); await p.waitForTimeout(60); await wide(v); }
    for (const part of [0, 5]) for (const g of GAMES) { await p.goto(URL + "more"); await p.goto(URL + "play"); await p.click(`[data-part="${part}"]`); await p.click(`[data-game=${g}]`); await p.waitForTimeout(60); await wide("게임 " + g); if (!await p.$("[data-gq]")) bad.push(`${n} 게임 ${g}: 시작되지 않음`); }
    for (const id of ["hello", "cafe"]) { await p.goto(URL + "s-" + id); for (const m of ["follow", "pick", "self"]) { await p.click(`[data-m=${m}]`); await p.waitForTimeout(250); await wide("회화 " + m);
      const g = await p.evaluate(() => { const m = [...document.querySelectorAll(".talk .msg")].at(-1), t = document.querySelector(".turn"); return m && t ? m.getBoundingClientRect().bottom - t.getBoundingClientRect().top : 0; }); if (g > 0) bad.push(`${n} 회화 ${id} ${m}: 상대 말이 ${Math.round(g)}px 가려짐`); } }
    await c.close();
  };
  await Promise.all([one(360, 640, 1), one(390, 844, 3), one(320, 568, 1, true), one(1180, 820, 1), one(820, 1180, 2)]);
  console.log(bad.length ? "화면 검사에서 찾은 문제:\n- " + bad.join("\n- ") : "화면 검사 통과"); process.exit(bad.length ? 1 : 0);
})().catch(e => { console.log("화면 검사 실패: " + e.message); process.exit(1); });
