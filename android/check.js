// 내용 검사: 올리기 전에 빠진 뜻, 겹친 id, 바뀐 순서를 찾는다. release.sh가 먼저 실행한다
// ids.json에는 지난번에 올린 순서가 들어 있다. 학습 기록이 이 순서로 저장되므로 뒤에 더하는 것만 된다
const fs = require("fs"), path = require("path"), vm = require("vm"), root = path.join(__dirname, ".."), FILE = path.join(__dirname, "ids.json");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
// 괄호 하나만 틀려도 화면이 열리지 않으므로 문법부터 본다
for (const f of fs.readdirSync(root).filter(f => f.endsWith(".js"))) try { new vm.Script(fs.readFileSync(path.join(root, f), "utf8"), { filename: f }); } catch (e) { console.error(`${f}: 코드가 잘못됨\n${e.stack.split("\n").slice(0, 3).join("\n").slice(0, 300)}`); process.exit(1); }
for (const m of html.matchAll(/<script>([\s\S]*?)<\/script>/g)) try { new vm.Script(m[1], { filename: "index.html" }); } catch (e) { console.error("index.html: 코드가 잘못됨 " + e.message); process.exit(1); }
const js = [...html.matchAll(/<script src="([\w.]+)"><\/script>/g)].map(m => m[1]).filter(f => f !== "game.js").map(f => fs.readFileSync(path.join(root, f), "utf8")).join("\n");
const [LS, XS, VOC, PH, NW, PR, DR, SY, GT, GN] = new Function(js + ";return [LESSONS,XSTEP,VOC,PHRASE,NEWS,PRON,DRILL,STORY,GTOP,GNAME]")();
const bad = [], plain = s => String(s ?? "").replace(/\*/g, ""), need = (ok, m) => ok || bad.push(m);
const now = { words: {}, lines: {}, ex: {}, v: [...VOC, ...PH.w].map(x => x.w) };

const ids = new Set();
for (const l of [...LS, ...XS]) {
  need(/^[a-z]+$/.test(l.id) && !ids.has(l.id), `${l.id}: id가 겹치거나 영어 소문자가 아님`); ids.add(l.id);
  need(l.ko && l.words?.length, `${l.id}: 제목이나 단어가 없음`);
  now.words[l.id] = l.words.map(w => plain(w.en)); now.ex[l.id] = [l.g, l.g2].map(g => g.ex.map(x => plain(x.en)));
  for (const w of l.words) need(w.en && w.ko, `${l.id}: 단어 뜻이 없음 (${w.en})`);
  for (const g of [l.g, l.g2]) { need(g?.title && g.desc && g.form && g.good && g.bad && g.ex.length > 1, `${l.id}: 문법에 빠진 항목이 있음 (${g?.title})`); for (const x of g.ex) need(x.en && x.ko, `${l.id}: 예문 뜻이 없음 (${x.en})`); }
}
for (const l of LS) for (const t of [l, l.two]) {
  need(t?.lines?.some(x => x.me) && t.lines.some(x => !x.me), `${l.id}: 대화가 없거나 한 사람만 말함`);
  now.lines[t.id] = t.lines.map(x => plain(x.en)); for (const x of t.lines) need(x.en && x.ko, `${t.id}: 대사 뜻이 없음 (${x.en})`);
}
const VER = /const VER="([^"]+)"/.exec(html)[1]; need(NW[0].v === VER && NW[0].items.length, `news.js의 맨 위가 ${VER}이 아님: 바뀐 내용을 적어야 함`);
for (const n of NW) for (const [t, m, go] of n.items) need(t && m && (!go || !/^[wgqs]-/.test(go) || ids.has(go.slice(2))), `news.js ${n.v}: 열어 볼 화면이 없음 (${go})`);
need(VOC.length === 5000, `필수 단어가 5,000개가 아님: ${VOC.length}`);
need(PH.w.length === PH.t.length * 10, `생활 표현은 한 칸이 열 개여야 함: ${PH.t.length}칸 ${PH.w.length}개`);
for (const c of PR) { need(c.t && c.d && (c.l.length >= 6 || c.how.length === 2 && c.p.length >= 8 && c.s.length >= 5), `발음 ${c.id}: 빠진 내용이 있음`);
  for (const x of [...c.p.flat(), ...c.s, ...c.l]) need(x.en && x.ko, `발음 ${c.id}: 뜻이 없음 (${x.en})`); for (const x of c.l) { const v = x.snd || x.pt || x.num; need(v && x.no.length === 2 && x.no.every(y => y) && new Set([v, ...x.no]).size === 3, `발음 ${c.id}: 소리나 보기가 없거나 같음 (${x.en})`);
    if (c.g) need(c.g === "verb" ? x.vb && x.vk && x.pp && plain(x.en).toLowerCase().split(/[^a-z]+/).includes(x.pt) : x.num, `${c.id}: 문장에 답이 없거나 빠진 항목이 있음 (${x.en})`); }
  need(DR.some(g => g[0] === (c.g || "") && (!c.g || g[3].length === 3)), `${c.id}: DRILL에 없는 무리`); }
need(new Set(PR.map(c => c.id)).size === PR.length, "발음: id가 겹침"); now.pr = PR.map(c => c.id); now.dr = Object.fromEntries(PR.map(c => [c.id, (c.l.length ? c.l.map(x => x.vb || x.en) : c.p.map(x => x[0].en)).map(plain)]));
// 문법 찾아보기: 어린이를 뺀 챕터의 문법이 한 번씩만 들어 있어야 한다
const gk = GT.flatMap(x => x[2].split(" ")), gw = LS.filter(l => l.st !== 4).flatMap(l => [l.id + "1", l.id + "2"]);
need(new Set(gk).size === gk.length, `gram.js: 두 번 든 문법 ${gk.filter((x, i) => gk.indexOf(x) !== i)}`); for (const k of gw) need(gk.includes(k), `gram.js: 빠진 문법 ${k}`); for (const k of [...gk, ...Object.keys(GN)]) need(gw.includes(k), `gram.js: 없는 문법 ${k}`);
// 짧은 이야기: 수준마다 한 문장 평균 낱말 수가 정한 범위에 있어야 난이도가 고르게 올라간다
const LEN = { 어린이: [2, 4.5], 초급: [4.5, 7], 중급: [7, 9.5], 고급: [9.5, 12.5] };
for (const c of SY) { const avg = c.s.reduce((a, x) => a + plain(x.en).split(" ").length, 0) / c.s.length, R = LEN[c.lv];
  need(/^sy[a-z]+$/.test(c.id) && c.t && c.en && c.pic && c.k.length >= 3 && c.k.every(x => x[0] && x[1]) && c.s.length >= 6 && c.s.length <= 10 && c.s.every(x => x.en && x.ko), `이야기 ${c.id}: 빠진 내용이 있거나 길이가 6~10문장이 아님`);
  need(R && avg >= R[0] && avg <= R[1], `이야기 ${c.id}: ${c.lv}치고 문장 길이가 맞지 않음 (평균 ${avg.toFixed(1)})`);
  need(c.q.length === 3 && c.q.every(q => q.t && c.s[q.at] && q.a.length === 3 && q.a.every(x => x) && new Set(q.a).size === 3), `이야기 ${c.id}: 문제가 셋이 아니거나 보기, 답 문장이 잘못됨`); }
need(new Set([...PR, ...SY].map(c => c.id)).size === PR.length + SY.length, "이야기: id가 겹침"); now.sy = SY.map(c => c.id);
const seen = new Set(); for (const x of [...VOC, ...PH.w]) { need(x.w && x.ko && x.en && x.ek, `${x.w}: 빈칸이 있음`); need(!seen.has(x.w), `${x.w}: 두 번 나옴`); seen.add(x.w); }
need([...html.matchAll(/\{id:"\w+",name:"[^"]+",kind:"[^}\n]*?,a:(\d+),z:(\d+)/g)].at(-1)?.[2] == now.v.length / 10, "COURSE의 끝 번호와 칸 수가 다름");

// 순서: 지난번 목록이 새 목록의 앞부분과 같아야 한다. 글자를 고친 것은 알려만 준다
const old = fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, "utf8")) : null, fixed = [];
const same = (a, b, n) => { if (!b) return bad.push(`${n}: 없어짐`); need(b.length >= a.length, `${n}: 항목이 줄어듦 ${a.length} → ${b.length}`); a.forEach((x, i) => { if (b[i] !== x) { b.includes(x) || a.includes(b[i]) ? bad.push(`${n}: 순서가 바뀜 (${x})`) : fixed.push(`${n}: ${x} → ${b[i]}`); } }); };
if (old) { for (const k of ["words", "lines"]) for (const id in old[k]) same(old[k][id], now[k][id], id + " " + k); for (const id in old.ex) old.ex[id].forEach((a, i) => same(a, now.ex[id]?.[i], `${id} 문법 ${i + 1}`)); same(old.v, now.v, "필수 단어"); if (old.pr) same(old.pr, now.pr, "발음 묶음"); for (const id of old.sy || []) need(now.sy.includes(id), `이야기 ${id}: 없어짐`); for (const id in old.dr) same(old.dr[id], now.dr[id], id + " 묶음"); }
if (bad.length) { console.error("내용 검사에서 멈췄습니다:\n- " + bad.slice(0, 40).join("\n- ")); process.exit(1); }
fs.writeFileSync(FILE, JSON.stringify(now));
console.log(`내용 검사 통과: 챕터 ${LS.length}, 시험 단계 ${XS.length}, 단어 ${Object.values(now.words).flat().length}, 필수 단어 ${VOC.length}, 생활 표현 ${PH.w.length}${fixed.length ? "\n글자를 고친 항목:\n- " + fixed.slice(0, 40).join("\n- ") : ""}`);
