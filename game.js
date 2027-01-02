// 게임: 단어(짝 맞추기, 듣고 고르기, 철자 만들기, 스피드), 문법, 회화. 화면 쪽 도구는 index.html이 E로 넘겨준다
// 단어 기록 st.words["챕터:w번호"] = {r: 연속으로 맞힌 횟수, t: 시각}. r이 3이면 외운 단어로 본다
const GAMES = [
  ["rain", "단어 비", "단어가 바닥에 닿기 전에 답을 고릅니다. 하트는 세 개, 맞힐수록 빨라집니다.", "떨어지는 그림이 바닥에 닿기 전에 낱말을 골라요."],
  ["pair", "짝 맞추기", "영어와 뜻을 둘씩 짝지어 모두 없앱니다.", "그림과 영어를 둘씩 짝지어요."],
  ["listen", "듣고 고르기", "소리만 듣고 뜻을 고릅니다.", "소리를 듣고 그림을 골라요."],
  ["spell", "철자 만들기", "뜻을 보고 글자를 차례대로 누릅니다.", "글자를 차례대로 눌러 낱말을 만들어요."],
  ["speed", "60초 스피드", "1분 동안 몇 개까지 맞힐 수 있는지 겨룹니다.", "그림에 맞는 낱말을 골라요. 시간제한은 없어요."],
  ["gram", "문법 고치기", "맞는 문장을 고르고, 흩어진 단어로 문장을 만듭니다.", "바르게 말한 문장을 찾아요."],
  ["reply", "대답 고르기", "상대의 말을 듣고 어울리는 대답을 고릅니다.", "친구 말에 어울리는 대답을 골라요."],
  ["sent", "문장 듣기", "글자 없이 문장을 듣고 뜻을 고릅니다.", "문장을 듣고 무슨 말인지 골라요."],
  ["dict", "받아쓰기", "들은 문장을 단어로 똑같이 만듭니다.", "들은 말을 차례대로 눌러 만들어요."]
];
// 게임 판: 바탕색, 글자색, 그림
const ART = {
  rain: ["#1b1464", "#fff", '<path d="M14 2v12M62 4v10M38 0v8" stroke="#8fa2ff" stroke-width="4" stroke-linecap="round"/><rect x="4" y="18" width="30" height="20" rx="7" fill="#ffcbdb"/><rect x="42" y="12" width="30" height="20" rx="7" fill="#ffe08a"/><path d="M4 54h68" stroke="#ff7a5f" stroke-width="5" stroke-linecap="round"/>'],
  pair: ["#2340e8", "#fff", '<rect x="2" y="12" width="36" height="44" rx="8" fill="#fff" opacity=".35" transform="rotate(-8 20 34)"/><rect x="30" y="6" width="36" height="46" rx="8" fill="#fff"/><circle cx="48" cy="29" r="9" fill="#ffcbdb"/>'],
  listen: ["#ffcbdb", "#3a0d1e", '<path d="M2 20v18h13l17 14V6L15 20z" fill="#f2492f"/><path d="M42 18a15 15 0 0 1 0 22M52 9a28 28 0 0 1 0 40" fill="none" stroke="#3a0d1e" stroke-width="6" stroke-linecap="round"/>'],
  spell: ["light-dark(#16161b,#34343c)", "#fff", '<g font-family="Schibsted Grotesk,sans-serif" font-weight="800" font-size="20" text-anchor="middle"><rect y="26" width="26" height="30" rx="7" fill="#fff"/><text x="13" y="48" fill="#16161b">a</text><rect x="25" y="4" width="26" height="30" rx="7" fill="#2340e8"/><text x="38" y="26" fill="#fff">b</text><rect x="50" y="26" width="26" height="30" rx="7" fill="#ffcbdb"/><text x="63" y="48" fill="#16161b">c</text></g>'],
  speed: ["#ff7a5f", "#2b0a04", '<circle cx="30" cy="31" r="26" fill="#fff"/><path d="M30 31V5a26 26 0 0 1 22 40z" fill="#2b0a04"/><circle cx="30" cy="31" r="5" fill="#ff7a5f"/>'],
  gram: ["#d5dcff", "#131c5c", '<rect y="6" width="64" height="18" rx="9" fill="#fff"/><path d="M8 15h48" stroke="#f2492f" stroke-width="4" stroke-linecap="round"/><rect x="10" y="34" width="66" height="20" rx="10" fill="#2340e8"/><path d="m22 44 5 5 10-10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>'],
  reply: ["#ececf1", "#16161b", '<path d="M12 2h30a12 12 0 0 1 0 24H12L0 34V14A12 12 0 0 1 12 2z" fill="#2340e8"/><path d="M34 24h30a12 12 0 0 1 12 12v20l-12-8H34a12 12 0 0 1 0-24z" fill="#ffcbdb" stroke="#ececf1" stroke-width="3"/>'],
  sent: ["#0c7a6b", "#fff", '<path d="M10 34V28a28 24 0 0 1 56 0v6" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/><rect x="2" y="30" width="18" height="26" rx="8" fill="#ffcbdb"/><rect x="56" y="30" width="18" height="26" rx="8" fill="#ffcbdb"/>'],
  dict: ["#ffe08a", "#3b2a00", '<rect x="2" y="6" width="54" height="48" rx="9" fill="#fff"/><path d="M12 21h32M12 32h22M12 43h14" stroke="#3b2a00" stroke-width="4" stroke-linecap="round"/><path d="m40 46 4-13 22-22 9 9-22 22z" fill="#f2492f"/>']
};
const GAME = E => {
  const list = () => E.kid() ? GAMES.slice(0, 5) : GAMES; // 어린이 화면에는 단어 게임 다섯 가지만
  const { esc, plain, eng, mix, speak, sayBtn, note, pcOf, met } = E, KNOW = 3;
  let P = null, tm = 0, iv = 0;
  const st = () => E.st(), kids = () => PARTS5[E.part()].no === "어린이", word = s => plain(s);
  const all = [...PARTS5.flatMap(p => p.list), ...XSTEP].flatMap(l => l.words.map((w, n) => ({ id: l.id + ":w" + n, en: word(w.en), ko: w.ko, pic: w.pic, l })));
  const lv = w => st().words[w.id]?.r ?? -1; // -1 아직 안 봄
  // 어린이 판은 그림으로 고르므로 같은 그림도 함께 내지 않는다
  const clash = (a, b) => E.clash(a, b) || kids() && !!a.pic && a.pic === b.pic;
  const uniq = ws => ws.filter((w, i) => !ws.slice(0, i).some(v => clash(v, w)));
  const inPart = () => all.filter(w => !w.l.x && w.l.part === E.part());
  const wrong = () => all.filter(w => lv(w) === 0);
  const scope = () => { const s = E.S.scope; return s === "wrong" && wrong().length >= 4 ? "wrong" : by(s) || vSec(s) ? s : ""; };
  const vSec = s => !kids() && /^v\d+$/.test(s || "") ? E.vSec(+s.slice(1)) : null; // 필수 단어 한 구간
  const phr = () => !!vSec(scope())?.[0]?.en.includes(" "); // 생활 표현 구간인지
  const by = id => PARTS5[E.part()].list.find(l => l.id === id) || (kids() ? null : XSTEP.find(l => l.id === id));
  const range = f => { const s = scope(), w = s === "wrong" ? wrong() : vSec(s) ? vSec(s) : s ? by(s).words.map((_, n) => all.find(w => w.id === s + ":w" + n)) : inPart(); const r = w.filter(f || (() => true)); return r.length >= 4 ? r : inPart().filter(f || (() => true)); };
  // 새 단어가 중심이다. 틀린 단어는 열에 셋, 전날까지 한두 번 맞힌 단어는 열에 둘까지만 섞고,
  // 새 단어가 떨어지면 본 지 오래된 것부터 낸다. 그래서 방금 맞힌 단어가 곧바로 다시 나오지 않는다
  const take = (n, f) => { const p = range(f), t = w => st().words[w.id]?.t || 0, old = p.filter(w => lv(w) >= 0).sort((a, b) => t(a) - t(b)), day = new Date().setHours(0, 0, 0, 0), nw = fresh(p);
    const a = old.filter(w => !lv(w)).slice(0, Math.round(n * .3)), b = old.filter(w => lv(w) > 0 && lv(w) < KNOW && t(w) < day).slice(0, Math.round(n * .2));
    return mix(uniq([...new Set([...a, ...b, ...mix(nw.slice(0, 24)), ...nw.slice(24), ...old, ...p])]).slice(0, n)); };
  const fresh = ws => { const m = met(); return ws.filter(w => !m(w)); }; // 아직 한 번도 안 나온 단어
  // 문법과 대화는 낸 때를 적어 두고 오래된 것부터 낸다. 기기마다 따로 둔다
  const SK = "english-v1-asked", asked = (() => { try { return JSON.parse(localStorage.getItem(SK)) || {}; } catch { return {}; } })();
  const old = (a, k) => mix(a).sort((x, y) => (asked[k(x)] || 0) - (asked[k(y)] || 0));
  const mark = ks => { for (const k of ks || []) asked[k] = Date.now(); try { localStorage.setItem(SK, JSON.stringify(asked)); } catch { } };
  // 틀린 보기는 같은 구간, 같은 단계의 단어부터 고른다. 다른 단계 말이 섞이면 난이도가 들쭉날쭉해진다
  const opts = (w, n, f) => { const o = [w]; for (const x of [...mix(vSec(scope()) || []), ...mix(inPart().filter(f || (() => true))), ...mix(all.filter(f || (() => true)))]) if (o.length < n && !o.some(y => clash(x, y))) o.push(x); return mix(o); };
  const pic = w => w.l.st === 4 && !NOPIC.includes(w.en) ? w.pic : ""; // 어린이: 그림만 보고 알 수 있는 말
  const ask = (w, k) => { // 단어 문제 하나
    if (k === "listen") return kids() ? { k: "c", w, say: E.wsay(w.en), opts: opts(w, 4, pic), show: "pic" } : { k: "c", w, say: E.wsay(w.en), opts: opts(w, 4), show: "ko" };
    const f = kids() ? "en" : Math.random() < .5 ? "ko" : "en";
    return { k: "c", w, q: f === "en" ? w.ko : w.en, p: kids() ? pic(w) : f === "en" ? w.pic : "", lang: f === "en" ? "" : "en", opts: opts(w, 4), show: f };
  };
  const build = (ans, ko, say, w) => { let b = mix(ans); for (let i = 0; i < 6 && b.join() === ans.join(); i++) b = mix(ans); return { k: "b", w, ko, say, ans, bank: b, at: 0, used: [], bad: 0 }; };
  const make = {
    pair: () => { const n = kids() ? 4 : 5, w = take(n * 2, kids() ? pic : null), q = []; for (let i = 0; i + 2 <= w.length; i += n) { const r = w.slice(i, i + n); q.push({ k: "p", ws: r, tiles: mix(r.flatMap(x => [{ w: x, s: "en" }, { w: x, s: "ko" }])), sel: -1, off: [], bad: [] }); } return q; },
    listen: () => take(kids() ? 8 : 10, kids() ? pic : null).map(w => ask(w, "listen")),
    rain: () => take(kids() ? 10 : 20, kids() ? pic : null).map(w => ({ ...ask(w), x: 15 + Math.random() * 70 | 0 })),
    spell: () => phr() ? take(8).map(w => ({ ...build(plain(w.ex).split(" "), w.ek, w.ex, w), sen: true })) : take(kids() ? 6 : 8, fit("spell")).map(w => build([...w.en], w.ko, w.en, w)), // 표현은 철자 대신 예문을 만든다
    speed: () => take(kids() ? 10 : 20, kids() ? pic : null).map(w => ask(w)),
    gram: () => { const gk = l => "g:" + l.g.good, ls = old(PARTS5[E.part()].list.flatMap(l => [{ g: l.g }, { g: l.g2 }]), gk); return mix([...ls.slice(0, 5).map(l => ({ k: "s", l, sk: [gk(l)], say: l.g.good, opts: mix([l.g.good, l.g.bad]), ans: l.g.good, why: l.g.desc })),
      ...ls.slice(5, 10).map(l => [l, old(l.g.ex.filter(x => plain(x.en).split(" ").length > 2), x => "e:" + x.en)[0]]).filter(x => x[1]).map(([l, x]) => ({ ...build(plain(x.en).split(" "), x.ko, x.en), sk: [gk(l), "e:" + x.en] }))]); },
    reply: () => { const ls = PARTS5[E.part()].list.flatMap(l => [l, l.two]), pr = ls.flatMap(l => l.lines.flatMap((x, i) => !x.me && l.lines[i + 1]?.me && plain(l.lines[i + 1].en).split(" ").length > 2 ? [{ l, a: x, b: l.lines[i + 1] }] : []));
      return old(pr, x => "r:" + x.a.en).slice(0, kids() ? 6 : 8).map(x => ({ k: "s", sk: ["r:" + x.a.en], l: x.l, sit: x.l.sit, q: x.a, say: x.a.en, ans: x.b.en, ko: x.b.ko, opts: mix([x.b.en, ...mix(pr.filter(y => y.l !== x.l)).slice(0, 2).map(y => y.b.en)]) })); }
  };
  // 듣기 문제로 낼 문장: 고른 범위의 예문과 대화. 낸 지 오래된 것부터 낸다
  const sents = () => { const v = vSec(scope()), ls = v ? [] : by(scope()) ? [by(scope())] : PARTS5[E.part()].list, seen = new Set();
    return (v ? v.map(w => ({ en: w.ex, ko: w.ek })) : ls.flatMap(l => [...l.g.ex, ...l.g2.ex, ...(l.lines || []), ...(l.two?.lines || [])])).map(x => ({ en: plain(x.en), ko: x.ko })).filter(x => { const n = x.en.split(" ").length; return x.ko && n > 2 && n < 10 && !seen.has(x.en) && seen.add(x.en); }); };
  Object.assign(make, {
    sent: () => { const a = sents(); return old(a, x => "h:" + x.en).slice(0, kids() ? 6 : 8).map(x => { const o = [x.ko]; for (const y of mix(a)) if (o.length < 3 && !o.includes(y.ko)) o.push(y.ko); return { k: "s", ear: true, sk: ["h:" + x.en], say: x.en, ans: x.ko, ko: "", opts: mix(o) }; }); },
    dict: () => old(sents(), x => "d:" + x.en).slice(0, kids() ? 5 : 6).map(x => ({ ...build(x.en.split(" "), x.ko, x.en), dic: true, sk: ["d:" + x.en] }))
  });
  const en = q => q.k === "b" || q.ear ? q.say : q.ans; // 그 문제의 영어 문장
  const key = g => g + ":" + E.part(), timed = () => P?.g === "speed" && !P.kid, rain = () => P?.g === "rain", byN = () => timed() || rain(); // byN: 맞힌 개수로 겨루는 게임
  // 단어 비: 떨어지는 시간. 맞힐수록 짧아지고 어린이는 넉넉하다
  const fall = () => P.kid ? Math.max(8000, 13000 - 250 * P.hit) : Math.max(2800, 7500 - 220 * P.hit);
  const land = () => { const q = cur(); if (!rain() || P.done || q.ok != null) return; if (document.hidden) { q.t0 = Date.now(); E.draw(); tm = setTimeout(land, q.ms); return; } q.pick = -1; q.ok = false; lose(q); };
  const lose = q => { P.life--; tally(false, q, q.w); E.save(); E.draw(); speak(E.wsay(q.w.en), true); tm = setTimeout(() => P && (P.life < 1 ? over() : next()), 1900); };
  const stop = () => { clearTimeout(tm); clearInterval(iv); P = null; };
  const play = g => { stop(); E.hush(); const qs = make[g](); if (!qs.length) return E.toast("이 단계에는 낼 문제가 없습니다."); P = { g, kid: kids(), qs, i: 0, hit: 0, n: 0, combo: 0, top: 0, nw: 0, miss: [], done: false, life: 3 };
    if (timed()) { P.end = Date.now() + 60000; iv = setInterval(tick, 200); } E.draw(); scrollTo(0, 0); cue(); };
  const tick = () => { const s = Math.max(0, P.end - Date.now()), e = document.querySelector("#gt"); if (e) { e.textContent = Math.ceil(s / 1000) + "초"; document.querySelector("#gb").style.width = s / 600 + "%"; } if (!s) over(); };
  const cur = () => P.qs[P.i];
  const cue = () => { const q = P && !P.done && cur(); if (q && rain()) tm = setTimeout(land, q.ms); if (q && q.say && ["listen", "reply", "sent", "dict"].includes(P.g)) speak(q.say, P.g === "reply"); };
  const ding = ok => { if (!st().opt.auto) return; try { const a = ding.c ||= new AudioContext(), o = a.createOscillator(), g = a.createGain(); o.type = "sine"; o.frequency.setValueAtTime(ok ? 660 : 220, a.currentTime); if (ok) o.frequency.setValueAtTime(880, a.currentTime + .08); g.gain.setValueAtTime(.08, a.currentTime); g.gain.linearRampToValueAtTime(0, a.currentTime + .2); o.connect(g).connect(a.destination); o.start(); o.stop(a.currentTime + .2); } catch { } };
  const tally = (ok, q, w) => { P.n++; mark(q.sk); if (w && !met()(w)) P.nw++; if (ok) { P.hit++; P.combo++; P.top = Math.max(P.top, P.combo); } else { P.combo = 0; const m = w ? { en: w.en, ko: w.ko } : { en: en(q), ko: q.ear ? q.ans : q.ko || q.l?.g.title || "" }; if (!P.miss.some(x => x.en === m.en)) P.miss.push(m); } if (w) note(w.id, ok); else if (!ok) E.noteS(en(q)); ding(ok); };
  const next = () => { clearTimeout(tm); if (!P || P.done) return; P.i++; if (byN() && P.i >= P.qs.length) P.qs.push(...make[P.g]()); if (P.i >= P.qs.length) return over(); E.draw(); cue(); };
  const over = () => { clearInterval(iv); clearTimeout(tm); P.done = true; const s = st(), t = byN(), b = t ? P.hit : Math.round(100 * P.hit / Math.max(1, P.n)), o = s.game[key(P.g)];
    P.val = b; P.rec = P.n > 0 && (!o || b > o.b); if (P.n) { s.game[key(P.g)] = { b: Math.max(b, o?.b || 0), n: (o?.n || 0) + 1 }; E.today().n++; } P.star = E.gStar(P.g, b); E.save(); E.draw(); scrollTo(0, 0); if (!E.bdCheck() && (P.star === 3 || P.rec && o)) E.burst(); };
  const choose = i => { const q = cur(); if (q.ok != null) return; const ok = q.k === "c" ? q.opts[i] === q.w : q.opts[i] === q.ans; clearTimeout(tm); q.pick = i; q.ok = ok; q.t1 = Date.now(); if (rain() && !ok) return lose(q); tally(ok, q, q.w);
    E.save(); E.draw(); if (!timed() && (ok || P.g === "speed") && P.g !== "listen") speak(q.k === "c" ? E.wsay(q.w.en) : en(q), true); if (ok || timed()) tm = setTimeout(next, rain() ? 700 : timed() ? ok ? 250 : 1100 : P.g === "reply" || P.g === "gram" || q.ear ? 2200 : 1100); };
  const tap = i => { const q = cur(); if (q.ok != null || q.used.includes(i)) return; if (q.bank[i] !== q.ans[q.at]) { q.bad++; q.no = i; ding(false); E.draw(); return; }
    q.no = null; q.used.push(i); q.at++; if (q.at === q.ans.length) { q.ok = q.bad < 2; tally(q.ok, q, q.w); E.save(); speak(q.say, true); if (q.ok) tm = setTimeout(next, q.dic ? 2600 : 1500); } E.draw(); };
  const tile = i => { const q = cur(), t = q.tiles[i]; if (q.off.includes(i) || q.sel === i) { q.sel = -1; return E.draw(); } if (t.s === "en") speak(t.w.en, true); if (q.sel < 0 || q.tiles[q.sel].s === t.s) { q.sel = i; q.no = null; return E.draw(); }
    const a = q.tiles[q.sel]; if (a.w === t.w) { q.off.push(i, q.sel); tally(!q.bad.includes(t.w), q, t.w); E.save(); } else { q.no = [i, q.sel]; ding(false); for (const w of [a.w, t.w]) if (!q.bad.includes(w)) q.bad.push(w); }
    q.sel = -1; E.draw(); if (q.off.length === q.tiles.length) tm = setTimeout(next, 700); };

  // 지금 범위에서 남은 새 단어와, 다 떨어졌을 때 옮겨 갈 곳
  const fit = g => g === "spell" && !phr() ? w => kids() ? /^[a-z]{3,6}$/.test(w.en) : /^[A-Za-z]{3,11}$/.test(w.en) : kids() && g ? pic : () => true; // 그 게임에 낼 수 있는 단어
  const left = g => fresh((scope() === "wrong" ? inPart() : range()).filter(fit(g))).length;
  const onward = g => { const i = E.part(), f = fit(g); if (left(g)) return null; if (scope() && scope() !== "wrong" && fresh(inPart().filter(f)).length) return ["단계 전체의 새 단어로", i];
    for (let j = i + 1; j < PARTS5.length; j++) if (PARTS5[j].no !== "어린이" && fresh(all.filter(w => w.l.part === j && f(w))).length) return [`${PARTS5[j].no} 새 단어로`, j]; return null; };
  const moreBtn = (g, o) => o ? `<button class="main" data-game="${g}" data-gto="${o[1]}">${o[0]} 하기</button>` : "";
  const home = () => { const p = PARTS5[E.part()], ws = inPart(), k = ws.filter(w => lv(w) >= KNOW).length, s = scope(), wr = wrong().length;
    return `<section class="sec"><div class="w">${E.kid() ? `<h2>무슨 게임을 할까요?</h2><p class="note">외운 낱말 ${k}개</p>` : `<h2>게임으로 외우기</h2><p class="note">새 단어부터 나오고, 틀린 단어만 조금씩 다시 섞입니다. 세 번 이어서 맞히면 외운 단어가 됩니다.</p><div style="margin-top:14px">${E.tabs()}</div>
    <h3>${p.name}</h3><p class="note">${left() ? `아직 안 나온 새 단어 <b>${left()}개</b>` : "이 범위의 단어는 모두 한 번씩 나왔습니다. 이제 본 지 오래된 단어부터 나옵니다."}<br>외운 단어 ${k} / ${ws.length}</p><div class="bar"><i style="width:${100 * k / ws.length}%"></i></div>
    <div class="row"><label>단어 범위 <select id="scope"><option value="">단계 전체, 새 단어부터</option>${p.list.map(l => `<option value="${l.id}" ${s === l.id ? "selected" : ""}>${l.no}. ${esc(l.ko)}</option>`).join("")}${p.no === "어린이" ? "" : [["t", "TOEIC Speaking 단어"], ["o", "OPIc 단어"]].map(([k, n]) => `<optgroup label="${n}">${XSTEP.filter(l => l.x === k).map(l => `<option value="${l.id}" ${s === l.id ? "selected" : ""}>${l.no}단계 ${esc(l.ko)}</option>`).join("")}</optgroup>`).join("") + E.vSecs(vSec(s) ? +s.slice(1) : -1).map(([n, ks]) => `<optgroup label="${n}">${ks.map(([k, t]) => `<option value="v${k}" ${s === "v" + k ? "selected" : ""}>${t}</option>`).join("")}</optgroup>`).join("")}<option value="wrong" ${s === "wrong" ? "selected" : ""} ${wr < 4 ? "disabled" : ""}>틀렸던 단어 ${wr}개</option></select></label></div>`}
    <div class="gg">${list().map(([k, n, d, c], i) => { const r = st().game[key(k)], ct = k === "speed" && !kids() || k === "rain"; return `<button data-game="${k}" style="--c:${ART[k][0]};--t:${ART[k][1]}"><svg viewBox="0 0 76 58" aria-hidden="true">${ART[k][2]}</svg><b>${k === "speed" && kids() ? "낱말 고르기" : k === "spell" && phr() ? "문장 만들기" : n}</b><small>${kids() ? c : k === "spell" && phr() ? "표현이 든 문장을 만듭니다." : d}</small>${r ? `<em>최고 ${+r.b}${ct ? "개" : "%"} ${E.stars(E.gStar(k, r.b))}</em>` : ""}</button>`; }).join("")}</div></div></section>`; };
  const face = (w, s) => s === "en" ? `<span lang="en">${esc(w.en)}</span>` : s === "pic" || P.kid && P.g === "pair" && pic(w) ? `<span class="pc" role="img" aria-label="${esc(w.ko)}">${pic(w)}</span>` : esc(w.ko);
  const view = () => { if (!P) return home(); const nm = GAMES.find(x => x[0] === P.g), q = cur();
    const title = P.g === "speed" && P.kid ? "낱말 고르기" : P.qs[0]?.sen ? "문장 만들기" : nm[1];
    const head = `<section class="dh"><div class="w"><div class="r"><h2>${title}</h2><button data-gq>${P.done ? "게임 목록" : "그만하기"}</button></div></div></section>`;
    if (P.done) { const wd = !["gram", "reply", "sent", "dict"].includes(P.g), go = wd ? onward(P.g) : null, c = list()[(list().indexOf(nm) + 1) % list().length];
      return `${head}<div class="w body">${E.stars(P.star)}<p class="big">${byN() ? `${P.hit}개` : `${P.val}%`}</p><h3>${["", "한 번 더 하면 늘어납니다", "잘하셨습니다", "아주 잘하셨습니다"][P.star] || "한 번 더 하면 늘어납니다"}</h3><p class="note">${P.n}문제 중 ${P.hit}문제를 맞혔습니다.${P.top > 2 ? ` 가장 길게 ${P.top}개를 이어서 맞혔습니다.` : ""}${P.rec ? " 새 최고 기록입니다." : ""}</p>${wd ? `<p class="note">처음 만난 단어 ${P.nw}개 · ${left(P.g) ? `아직 안 나온 새 단어 ${left(P.g)}개` : "이 범위의 새 단어를 모두 만났습니다"}</p>` : ""}
      ${P.miss.length ? `<h3>다시 볼 것</h3><ul class="list">${P.miss.map(x => `<li>${eng(x.en)}<span>${esc(x.ko)}</span>${sayBtn(x.en)}</li>`).join("")}</ul>` : ""}<div class="end row">${moreBtn(P.g, go)}<button ${go ? "" : 'class="main"'} data-game="${P.g}">${wd && scope() !== "wrong" && left(P.g) ? "새 단어로 한 판 더" : "한 판 더"}</button><button data-game="${c[0]}">${c[0] === "speed" && P.kid ? "낱말 고르기" : c[1]} 하기</button></div></div>`; }
    const top = timed() ? `<div class="tm"><div class="r"><b>${P.hit}개 맞힘${P.combo > 2 ? ` · ${P.combo}개 연속` : ""}</b><b id="gt">${Math.ceil(Math.max(0, P.end - Date.now()) / 1000)}초</b></div><div class="tb"><i id="gb" style="width:${Math.max(0, P.end - Date.now()) / 600}%"></i></div></div>` : rain() ? `<div class="r" style="display:flex;justify-content:space-between"><b>${P.hit}개 맞힘${P.combo > 2 ? ` · ${P.combo}개 연속` : ""}</b><span class="hp" role="img" aria-label="남은 하트 ${P.life}개">${[0, 1, 2].map(i => i < P.life ? "❤️" : "<s>❤️</s>").join("")}</span></div>` : `<p class="note">${P.i + 1} / ${P.qs.length}${P.combo > 2 ? ` · ${P.combo}개 연속` : ""}</p>`;
    const d = q.ok != null, after = rain() ? d && !q.ok ? `<p class="res" role="status">${eng(q.w.en)} ${esc(q.w.ko)}</p>` : "" : d && !q.ok && !timed() ? `<div role="status"><p class="res">다시 볼 문제입니다</p><p>${q.w ? `${pcOf(q.w)} ${eng(q.w.en)} ${esc(q.w.ko)}` : `${eng(en(q))} ${q.ear ? esc(q.ans) : q.dic ? esc(q.ko) : ""}`}</p>${q.why ? `<p class="note">${esc(q.why)}</p>` : ""}</div><div class="row"><button class="main" data-gn>다음</button>${sayBtn(q.w?.en || en(q))}</div>` : d && !timed() ? `<p class="res" role="status">맞았습니다${q.ear || q.dic ? `: ${eng(q.say)}` : q.ko && q.k === "s" ? `: ${esc(q.ko)}` : ""}</p>` : "";
    let b = "";
    if (q.k === "p") b = `<p class="note">${P.kid ? "그림과 낱말을 하나씩 누르세요." : "영어와 뜻을 하나씩 누르세요."}</p><div class="tiles">${q.tiles.map((t, i) => `<button data-gt="${i}" class="${q.sel === i ? "r" : ""} ${q.no?.includes(i) ? "no" : ""} ${q.off.includes(i) ? "off" : ""}" ${q.off.includes(i) ? "disabled" : ""}>${face(t.w, t.s)}</button>`).join("")}</div>`;
    else if (rain()) { q.ms ||= fall(); q.t0 ||= Date.now(); const at = Math.min(q.ms, (d && q.t1 || Date.now()) - q.t0), pt = P.kid && pic(q.w);
      b = `<div class="rain ${d ? "end" : ""} ${d && !q.ok ? "no" : ""}"><b ${q.lang ? 'lang="en"' : ""} style="--x:${q.x}%;animation-duration:${q.ms}ms;animation-delay:-${q.pick === -1 ? q.ms : at}ms">${pt ? `<span class="pc" role="img" aria-label="${esc(q.w.ko)}">${pt}</span>` : esc(q.q)}</b></div><div class="opts">${q.opts.map((o, i) => `<button data-gc="${i}" ${d ? "disabled" : ""} class="${d && o === q.w ? "r" : d && q.pick === i ? "no" : ""}">${face(o, q.show)}</button>`).join("")}</div>`; }
    else if (q.k === "b") b = `<p class="ask">${P.kid && q.w && pic(q.w) ? `<span class="pc">${pic(q.w)}</span> ` : ""}${q.dic && !d && !q.peek ? "들은 문장을 만드세요" : esc(q.ko)}</p>${q.dic && !d ? `<div class="row"><button data-say="${esc(q.say)}">다시 듣기</button>${q.peek ? "" : `<button data-gp>뜻 보기</button>`}</div>` : ""}<div class="slot ${q.w && !q.sen ? "lt" : ""}" lang="en">${q.ans.map((x, i) => `<span class="${i < q.at ? "" : "em"}">${i < q.at ? esc(x) : q.w && !q.sen ? "_" : ""}</span>`).join("")}</div><div class="bank" lang="en">${q.bank.map((x, i) => `<button data-gl="${i}" class="${q.no === i ? "no" : ""}" ${q.used.includes(i) ? "disabled" : ""}>${esc(x)}</button>`).join("")}</div>${d ? "" : `${q.dic ? "" : `<div class="row">${sayBtn(q.say)}</div>`}<p class="note">${q.bad ? q.bad === 1 ? "한 번 틀렸습니다. 한 번 더 틀리면 다시 볼 문제가 됩니다." : "끝까지 완성해 보세요." : ""}</p>`}`;
    else { const cs = (o, i) => `data-gc="${i}" ${d ? "disabled" : ""} class="${d && o === (q.k === "c" ? q.w : q.ans) ? "r" : d && q.pick === i ? "no" : ""}"`;
      const qh = P.g === "listen" ? `<p class="ask">${P.kid ? "무슨 소리일까요?" : "들린 단어의 뜻을 고르세요"}</p><div class="row"><button data-say="${esc(q.say)}">다시 듣기</button>${d || q.peek ? `<b class="ask" lang="en">${esc(q.w.en)}</b>` : `<button data-gp>글자 보기</button>`}</div>` :
        q.ear ? `<p class="ask">무슨 뜻일까요?</p><div class="row"><button data-say="${esc(q.say)}">다시 듣기</button>${d || q.peek ? "" : `<button data-gp>글자 보기</button>`}</div>${d || q.peek ? `<p class="ask">${eng(q.say)}</p>` : ""}` :
        P.g === "gram" ? `<p class="ask">바르게 말한 문장은?</p><p class="note">${esc(q.l.g.title)}</p>` : P.g === "reply" ? `<p class="note">${esc(q.sit)}</p><p class="ask">${eng(q.q.en)}</p>${d || P.kid ? `<p>${esc(q.q.ko)}</p>` : ""}<div class="row">${sayBtn(q.say)}</div>` : `<p class="ask" ${q.lang ? 'lang="en"' : ""}>${q.p ? `<span class="pc">${q.p}</span> ` : ""}${esc(q.q)}</p>`;
      b = qh + (q.k === "c" ? `<div class="opts">${q.opts.map((o, i) => `<button ${cs(o, i)}>${face(o, q.show)}</button>`).join("")}</div>` : `<div class="pick">${q.opts.map((o, i) => `<button ${cs(o, i)}>${q.ear ? esc(o) : eng(P.g === "gram" ? plain(o) : o)}</button>`).join("")}</div>`); }
    return `${head}<div class="w body">${top}<div class="qz ${P.kid ? "kd" : ""}">${b}${after}</div></div>`; };
  const click = d => { if (d.game) { if (d.gto) { E.S.part = +d.gto; E.S.scope = ""; } play(d.game); } else if (d.gq != null) { stop(); E.hush(); E.draw(); scrollTo(0, 0); } else if (!P) return false; else if (d.gn != null) next(); else if (P.done) return false; else if (d.gc != null) choose(+d.gc); else if (d.gl != null) tap(+d.gl); else if (d.gt != null) tile(+d.gt); else if (d.gp != null) { cur().peek = true; E.draw(); } else return false; return true; };
  return { view, click, stop, on: () => !!P && !P.done, known: p => { const w = all.filter(x => x.l.part === p); return [w.filter(x => lv(x) >= KNOW).length, w.length]; } };
};
