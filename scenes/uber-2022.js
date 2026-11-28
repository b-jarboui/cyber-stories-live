// uber-2022 "Approve? Approve? Approve?". Form: the countdown (a count of requests). No map.
// Facts: lessons/uber-2022/facts.md (Uber newsroom security update, 15-19 Sep 2022). The number of requests is NOT known: never shown.
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip } = K;
  const X = kit(K), { W, go, check, cross, svgMon } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;

  // ---------- the phone with the login request; props: req (0/1 shown), stack (extra cards behind), ans (0 none, 1 approved, -1 denied), dim
  const PH = P(6.2, 6.6), PW = PH * 0.49;
  const phone = el(`<div class="ph" style="width:${PW * 100}px;height:${PH * 100}px"><div class="ph-scr"><div class="ly"><div class="clk" style="font-size:60px">9:41</div><div class="day">Work phone</div>
    <div class="stk" style="position:relative;width:100%;margin-top:10px"></div></div></div></div>`,
    { u: P(-3.3, 0), v: P(-0.1, 2.2), z: 30, props: { req: 0, stack: 0, ans: 0, press: 0 } });
  {
    const stk = phone.node.querySelector('.stk'); let key = '';
    phone.fn = (tt, st) => {
      const n = Math.max(0, Math.floor(st.stack + 1e-6)), a = st.ans > 0.5 ? 1 : st.ans < -0.5 ? -1 : 0, k = `${st.req > 0.5}|${n}|${a}|${st.press > 0.5}`;
      if (k === key) return; key = k;
      const behind = Array.from({ length: Math.min(n, 4) }, (_, i) => `<div style="position:absolute;left:${8 + i * 4}px;right:${8 + i * 4}px;top:${-10 - i * 9}px;height:60px;border-radius:18px;background:rgba(255,255,255,${0.16 - i * 0.03})"></div>`).join('');
      const head = a === 1 ? `<div style="font:700 22px var(--ui);color:${COL.green}">✓ Approved</div>` : a === -1 ? `<div style="font:700 22px var(--ui);color:${COL.red}">✕ Denied</div>` : `<div style="font:700 21px var(--ui)">Approve this login?</div>`;
      stk.innerHTML = st.req > 0.5 ? behind + `<div style="position:relative;background:rgba(255,255,255,.95);color:#1f2a37;border-radius:20px;padding:16px;display:flex;flex-direction:column;gap:10px;box-shadow:0 10px 30px rgba(0,0,0,.4)">
        <div class="hd" style="font-size:11px;color:#6b7785">Work sign-in · second check</div>${head}<div style="font:15px var(--ui);color:#45505e">Someone is signing in to your work account.</div>
        <div style="display:flex;gap:10px"><span style="flex:1;text-align:center;padding:10px;border-radius:12px;background:#fee2e2;color:#b91c1c;font:700 17px var(--ui);${a === -1 || (st.press > 0.5 && a !== 1) ? 'outline:4px solid #f87171' : ''}">Deny</span><span style="flex:1;text-align:center;padding:10px;border-radius:12px;background:#dcfce7;color:#15803d;font:700 17px var(--ui);${a === 1 ? 'outline:4px solid #4ade80' : ''}">Approve</span></div></div>` : '';
    };
  }
  const SIDE = P([3.2, 0.1], [0, -3.0]), SW = P(6.6, 7.4);
  const side = (html, dv = 0) => el(`<div class="col${P('', ' center')}" style="gap:12px;white-space:normal;width:${SW * 100}px;${P('', 'align-items:center;text-align:center')}">${html}</div>`, { u: SIDE[0], v: SIDE[1] + dv, z: 31 });
  const ask = (tt, extra) => { set(phone, tt, { req: 1, ans: 0, press: 0, stack: extra }); };

  // =====================================================================  1. THE QUESTION
  W(S('open1') - 0.3); t = go(0.5); fadeIn(phone, t, 0.5, { scale: 0.9 }); ask(t + 0.3, 0);
  W(S('open2') + 0.6); ask(X.now, 1); W(S('open2') + 1.6); ask(X.now, 2);
  const s3 = side(line('One wrong tap can let a stranger in.', COL.red, P(32, 30)));
  W(S('open3') + 0.3); fadeIn(s3, go(0.5), 0.5, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(52, 38)}px">Approve? Approve? Approve?</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); fadeOut(phone, t, 0.4); fadeOut(s3, t, 0.4);
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. A NORMAL LOGIN
  const date = X.hud(`<div class="col"><span class="hd" style="font-size:${P(15, 13)}px;color:${COL.gold}">September 2022</span><span class="hd" style="font-size:${P(22, 18)}px">Uber</span></div>`);
  const uber = el(`<div class="col center" style="align-items:center;gap:10px"><span style="font-size:${P(80, 80)}px">🚗</span><span class="disp" style="font-size:${P(34, 34)}px">Uber, the ride company</span></div>`, { u: 0, v: P(0.4, 0.6), z: 31 });
  W(S('place1') - 0.5); t = go(0.5); fadeOut(tc, t, 0.4); fadeIn(date, t + 0.2, 0.5, { shift: [0.2, 0] }); fadeIn(uber, t + 0.3, 0.5, { scale: 0.9 });
  const con = el(`<div class="col center" style="align-items:center;gap:8px;white-space:normal;width:${P(640, 640)}px"><span style="font-size:70px">🧑‍💼</span><span class="disp" style="font-size:${P(30, 30)}px">A contractor</span><i class="em" style="font-size:${P(20, 22)}px;color:#eef2f7">does work for a company, but is not on its staff</i></div>`, { u: 0, v: P(0.2, 0.6), cls: 'chip', z: 31 });
  W(S('place2') + 0.2); t = go(0.5); fadeOut(uber, t, 0.3); fadeIn(con, t + 0.2, 0.5, { scale: 0.9 });
  // two locks: password + a yes from the phone
  const lock1 = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(60, 56)}px">🔑</span><span class="hd" style="font-size:${P(16, 20)}px">1. Password</span></div>`, { u: P(-3.2, -2.2), v: P(0.2, 0.6), cls: 'chip s-ice', z: 31 });
  const plus = el(`<span class="disp" style="font-size:50px">+</span>`, { u: 0, v: P(0.2, 0.6), z: 31 });
  const lock2 = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(60, 56)}px">📱</span><span class="hd" style="font-size:${P(16, 20)}px">2. A yes on the phone</span></div>`, { u: P(3.2, 2.2), v: P(0.2, 0.6), cls: 'chip s-ice', z: 31 });
  const inn = el(`<span class="lbl ui" style="font-size:${P(22, 24)}px">= into the work tools ${svgMon(40, COL.ice)}</span>`, { u: 0, v: P(-2.0, -1.8), z: 31 });
  W(S('place3') + 0.2); t = go(0.6); fadeOut(con, t, 0.3); fadeIn(lock1, t + 0.2, 0.5, { scale: 0.85 });
  W(S('place4') + 0.1); t = go(0.8); fadeIn(plus, t, 0.3); fadeIn(lock2, t + 0.2, 0.5, { scale: 0.85 }); fadeIn(inn, t + 0.6, 0.5);

  // =====================================================================  3. THE PASSWORD
  const thief = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(70, 64)}px">🕵️</span><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.red}">A stranger</span></div>`, { u: P(-3.2, -2.2), v: P(-2.4, -2.4), z: 31 });
  W(S('steal1') + 0.2); t = go(1.0); to(lock1, t, 1.0, { v: P(-0.2, -0.0), u: P(-3.2, -2.2) }); fadeOut(inn, t, 0.3); fadeIn(thief, t + 0.4, 0.5, { scale: 0.8 });
  const dark = el(`<div class="bk-bar" style="background:#1f2937;color:#9ca3af"><span class="dots"><i></i><i></i><i></i></span>a criminal market</div><div style="padding:12px 20px;font:${P(17, 20)}px var(--ui);display:flex;flex-direction:column;gap:6px">` +
    ['work login · for sale', 'work login · for sale', 'contractor login · <b style="color:#b91c1c">sold</b>', 'work login · for sale'].map(s => `<div style="display:flex;justify-content:space-between;border-bottom:1px solid #eef1f4;padding:5px 0"><span>🔑 ${s}</span></div>`).join('') + '</div>',
    { u: P(3.2, 0), v: P(-1.8, -4.4), w: P(5.6, 6.6), cls: 'bank', z: 32 });
  const darkT = el(`<i class="em" style="font-size:${P(18, 20)}px;color:#eef2f7">Uber says: very likely bought on the dark web</i>`, { u: P(3.2, 0), v: P(-0.4, -2.8), z: 32 });
  W(S('steal2') + 0.2); t = go(0.6); fadeIn(dark, t, 0.5, { shift: [0, 0.15] }); fadeIn(darkT, t + 0.3, 0.4);

  // =====================================================================  4. AGAIN AND AGAIN (the requests pile up; their number is not known)
  W(S('count1') - 0.3); t = go(0.5); [lock1, plus, lock2, thief, dark, darkT, date].forEach(x => fadeOut(x, t, 0.4));
  set(phone, t, { req: 0, ans: 0, stack: 0 }); fadeIn(phone, t + 0.2, 0.5, { scale: 0.92 });
  const tries = el(`<span class="disp" style="font-size:${P(44, 40)}px;color:${COL.gold}">…</span>`, { u: SIDE[0], v: SIDE[1] + P(1.6, 1.4), z: 31, props: { k: 0 },
    fn: (tt, st, n) => { const k = Math.floor(st.k + 1e-6); n.firstChild.textContent = ['', 'Approve?', 'Approve? Approve?', 'Approve? Approve? Approve?', 'Again… and again…'][Math.min(k, 4)]; } });
  set(tries, t + 0.2, { o: 1 });
  W(S('count2')); ask(X.now, 0); to(tries, X.now, 0.05, { k: 1 });
  const blocked = side(`<span class="lbl ui" style="font-size:${P(22, 23)}px;color:${COL.green}">${check(COL.green, 26)}At first, the phone blocked the stranger</span>`, P(-0.2, -0.4));
  W(S('count3') + 0.3); t = go(0.6); to(phone, t, 0.3, { ans: -1 }); fadeIn(blocked, t, 0.5, { shift: [0, 0.12] });
  W(S('count4') + 0.2); fadeOut(blocked, go(0.3), 0.3); ask(X.now, 1); to(tries, X.now, 0.05, { k: 2 });
  W(S('count4') + dur('count4') * 0.6); ask(X.now, 2); to(tries, X.now, 0.05, { k: 3 });
  W(S('count5')); ask(X.now, 3); to(tries, X.now, 0.05, { k: 4 });
  const unk = el(`<i class="em" style="font-size:${P(17, 19)}px">How many times? Uber did not say.</i>`, { u: SIDE[0], v: SIDE[1] + P(0.6, 0.5), z: 31 });
  fadeIn(unk, X.now + 0.6, 0.5);

  // =====================================================================  5. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const sub = el(`<i class="em" style="font-size:${P(22, 22)}px;color:#eef2f7">You are not logging in.</i>`, { u: 0, v: P(-0.4, -0.3), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.5, -1.3), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.45); fadeIn(sub, go(0.5), 0.5);
  W(S('turn') + dur('turn') * 0.65); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  6. ONE TAP, AND INSIDE
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, sub, ring, tries, unk].forEach(x => fadeOut(x, t, 0.45));
  const acc = side(line('Eventually, one was accepted.', COL.red, P(32, 30)));
  W(S('act1') + dur('act1') * 0.6); t = go(0.6); to(phone, t, 0.3, { ans: 1, stack: 0 }); fadeIn(acc, t, 0.5, { shift: [0, 0.12] });
  const why = side(`<i class="em" style="font-size:${P(20, 22)}px;color:#eef2f7">Why? Uber does not say.</i>`, P(-1.0, -0.9));
  W(S('act2') + 0.2); fadeIn(why, go(0.5), 0.5);
  // inside: the work tools
  const tools = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>Work tools</div><div class="tl" style="padding:16px 20px;display:grid;grid-template-columns:repeat(3,1fr);gap:12px"></div>`,
    { u: P(2.6, 0), v: P(-0.2, -3.3), w: P(7.4, 7.4), cls: 'bank', z: 32, props: { rk: 0 } });
  { const g = tools.node.querySelector('.tl'); let last = -1; const T = ['💬 Chat (Slack)', '👤 Staff accounts', '👤 Staff accounts', '🧾 Bills tool', '⚙️ Settings', '🌐 Web pages'];
    tools.fn = (tt, st) => { const r = Math.floor(st.rk + 1e-6); if (r === last) return; last = r;
      g.innerHTML = T.map((s, i) => `<div style="padding:12px;border-radius:10px;font:${P(16, 18)}px var(--ui);background:${i < r ? '#fee2e2' : '#f1f5f9'};border:2px solid ${i < r ? '#f87171' : '#e2e8f0'}">${s}${i < r ? ' 🔓' : ''}</div>`).join(''); }; }
  W(S('act3') - 0.2); t = go(0.6); [acc, why].forEach(x => fadeOut(x, t, 0.4)); to(phone, t, 0.5, { o: P(0.35, 0) }); fadeIn(tools, t + 0.2, 0.5, { shift: [0, 0.15] });
  to(tools, S('act3') + 0.5, Math.max(1, dur('act3') - 1), { rk: 3 }, 'linear');
  // the chat group and the web pages (rev)
  const chat = el(`<div class="bk-bar">Company chat · whole company</div><div style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;font:${P(17, 20)}px var(--ui)">` +
    `<div style="display:flex;gap:10px;align-items:center"><span style="font-size:28px">🕵️</span><div class="bb them" style="filter:blur(4px)">██████ ████ ███████ ████</div></div><i class="em" style="color:#6b7785;font-size:${P(14, 16)}px">the stranger writes to everyone · many staff saw it</i></div>`,
    { u: P(-3.0, 0), v: P(1.2, 2.6), w: P(6.4, 7.2), cls: 'bank', z: 33 });
  W(S('rev1') + 0.2); t = go(0.6); to(tools, t, 0.4, { rk: 5 }); fadeIn(chat, t + 0.2, 0.5, { scale: 0.9 });
  const page = el(`<div class="bk-bar">🌐 one of Uber's own web pages</div><div style="padding:18px;display:grid;place-items:center;height:${P(150, 160)}px;background:#e5e7eb"><span class="chip small f-red hd" style="font-size:13px">picture hidden: shocking image</span></div>`,
    { u: P(3.0, 0), v: P(1.4, -0.4), w: P(5.4, 6.4), cls: 'bank', z: 34 });
  W(S('rev2') + 0.3); t = go(0.6); to(tools, t, 0.4, { rk: 6 }); fadeIn(page, t + 0.2, 0.5, { scale: 0.9 });

  // =====================================================================  7. HOW IT ENDED (status board)
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([phone, tools, chat, page], t);
  const ROWS = [['end1', '🔌', 'Many internal tools switched off, then back on', 'b'], ['end2', '🔁', 'Secret codes changed · staff log in again', 'b'],
    ['end3', '✅', 'No sign of card numbers or trip history reached', 'k'], ['end4', '⚠️', 'Some staff chat messages and bills-tool information downloaded', 'r'],
    ['end5', '👥', 'Uber believes: linked to a hacking group called Lapsus', 'b'], ['end6', '🛡️', 'Working with American police · stronger second checks', 'k']];
  const board = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>Uber security update · September 2022</div><div class="rw" style="padding:8px 20px 14px"></div>`,
    { u: 0, v: P(0, 0.2), w: P(11.0, 7.6), cls: 'bank', z: 31, props: { n: 0 } });
  { const r = board.node.querySelector('.rw'); let last = -1; const c = { b: '#1f2a37', k: '#15803d', r: '#b91c1c' };
    board.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      r.innerHTML = ROWS.slice(0, n).map(([, ic, s, k], i) => `<div style="display:flex;gap:12px;align-items:center;padding:9px 0;border-bottom:1px solid #eef1f4;font:${P(19, 21)}px/1.3 var(--ui);color:${c[k]};${i === n - 1 ? 'background:#fff7e0' : ''}"><span style="font-size:24px">${ic}</span>${s}</div>`).join(''); }; }
  set(board, t, { o: 1 });
  ROWS.forEach(([id], i) => to(board, S(id) + 0.2, 0.05, { n: i + 1 }));

  // =====================================================================  8. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([board], t);
  const k1 = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(60, 56)}px">🔑</span><span class="lbl hd" style="font-size:${P(16, 20)}px;color:${COL.red}">${check(COL.red, 20)}Password: he had it</span></div>`, { u: P(-3.2, -2.2), v: P(1.0, 2.6), cls: 'chip s-red', z: 31 });
  const k2 = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(60, 56)}px">📱</span><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">A yes: missing</span></div>`, { u: P(3.2, 2.2), v: P(1.0, 2.6), cls: 'chip s-gold', z: 31 });
  W(S('trick2') + 0.2); t = go(0.8); fadeIn(k1, t, 0.5, { scale: 0.85 }); fadeIn(k2, t + 0.3, 0.5, { scale: 0.85 });
  const keep = el(line('So he kept asking, until a yes came.', COL.gold, P(36, 32)), { u: 0, v: P(-1.6, -1.2), z: 31, style: 'white-space:normal;width:' + P(1000, 700) + 'px;text-align:center' });
  W(S('trick3') + 0.2); fadeIn(keep, go(0.6), 0.6, { shift: [0, 0.12] });

  // =====================================================================  9. ONE TAP ON NO (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([k1, k2, keep], t);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  set(imag, t, { o: 1 }); set(phone, t, { o: 1, req: 1, ans: 0, stack: 0, press: 0 });
  const notme = side(line('I did not start this login.', COL.ink, P(32, 30)));
  W(S('back2') + 0.4); fadeIn(notme, go(0.5), 0.5, { shift: [0, 0.12] });
  const call = side(`<span class="lbl ui" style="font-size:${P(21, 23)}px">📞 Calls security, on a number the company already has</span>`, P(-1.2, -1.2));
  W(S('back3') + 0.2); t = go(0.6); to(phone, t, 0.3, { press: 1 }); to(phone, t + 0.4, 0.3, { ans: -1 });
  W(S('back3') + dur('back3') * 0.5); fadeIn(call, go(0.5), 0.5, { shift: [0, 0.12] });
  const reply = side(`<div class="bb them" style="font-size:${P(20, 22)}px">Thank you for telling us. We will lock that account now.</div>`, P(-2.4, -2.4));
  W(S('back4') - 0.1); fadeIn(reply, go(0.5), 0.5, { shift: [0, 0.12] });
  const out = el(`<span class="lbl ui" style="font-size:${P(22, 24)}px;color:${COL.green}">${check(COL.green, 26)}One tap on no. One call. The stranger stays outside.</span>`, { u: 0, v: -VH / 2 + P(0.55, 0.9), cls: 'chip s-green', z: 32 });
  W(S('back5') + 0.2); fadeIn(out, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  10. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, phone, notme, call, reply, out], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 38)}px">Push fatigue</div>` +
    `<div class="disp" style="font-size:${P(28, 26)}px;color:${COL.gold}">also called push bombing</div></div>`, { u: 0, v: P(2.0, 4.0), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const P3 = [['idea3', '🔑', 'The thief has your password: only your yes is missing'], ['idea4', '📱', 'Login after login: approve? approve? approve?'],
    ['idea5', '💬', 'Sometimes a call or message too: “I am IT. Just approve it.”'], ['idea6', '😩', 'A tired person taps yes, just to make it stop']];
  const pIt = P3.map(([id, ic, s], i) => el(`<span class="lbl ui" style="font-size:${P(20, 23)}px;white-space:normal;width:${P(900, 680)}px"><span style="font-size:30px">${ic}</span>${s}</span>`, { u: 0, v: P(0.6 - i * 1.0, 2.0 - i * 1.3), cls: 'chip s-ice', z: 31 }));
  pIt.forEach((x, i) => { W(S(P3[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });
  // number matching demo
  const nm = el(`<div class="lbl number-match" style="gap:30px;align-items:center;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">` +
    `<div class="col center" style="align-items:center;gap:8px"><span class="hd" style="font-size:13px;color:${COL.muted}">Login screen</span><div class="bank" style="padding:16px 26px;font:700 54px var(--hud);color:#1f2a37" data-literal>37</div></div>` +
    `<span style="font-size:40px">${K.rtl ? P('←', '↓') : '→'}</span>` +
    `<div class="col center" style="align-items:center;gap:8px"><span class="hd" style="font-size:13px;color:${COL.muted}">Your phone</span><div class="bank" style="padding:14px 20px;font:18px var(--ui);color:#1f2a37">Type the number you see: <b style="border:2px solid #2d6cdf;border-radius:6px;padding:2px 10px" data-literal>37</b></div></div></div>`,
    { u: 0, v: P(-0.5, -0.4), z: 31 });
  const cisa = el(`<span class="ui" style="font-size:${P(20, 23)}px;white-space:normal;width:${P(900, 680)}px;display:block;text-align:center"><b style="color:${COL.gold}">2022 · CISA</b>, America's cyber defence agency, advises <b>number matching</b>: no more blind yes.</span>`, { u: 0, v: P(1.5, 2.6), z: 31 });
  W(S('idea7')); t = go(0.5); [...pIt, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(cisa, t + 0.3, 0.5);
  W(S('idea8') + 0.1); fadeIn(nm, go(0.6), 0.6, { scale: 0.9 });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">` +
    ['📱 A login you did not start', '🔁 Many requests in a row', '💬 Someone pushing you to approve'].map(s => `<span class="chip small f-red hd" style="font-size:${P(16, 20)}px">${s}</span>`).join('') + '</div>', { u: 0, v: P(0.3, 1.2), z: 32 });
  W(S('idea9')); t = go(0.5); fadeOut(cisa, t, 0.4); fadeOut(nm, t, 0.4); fadeIn(signs, t + 0.2, 0.5, { scale: 1.2 });
  const DEF = [['idea10', '✕ Did not start the login? Tap Deny. Every time.'], ['idea11', '📣 Tell security at once: many requests mean someone has your password'], ['idea12', '🔑 Change that password, the way your company says']];
  const defIt = DEF.map(([id, s], i) => el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(900, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(-1.2 - i * 1.05, -1.4 - i * 1.5), cls: 'chip s-green', z: 32 }));
  defIt.forEach((x, i) => { W(S(DEF[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, signs, ...defIt], t);
  const C2 = [['close2', 'A login request you did not start? Do not tap Approve.'], ['close3', 'Check another way: the security team, on a number you know.'], ['close4', 'Tell someone, even if it happened only once.']];
  const cIt = C2.map(([id, s], i) => el(`<span class="ui" style="font-size:${P(25, 25)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">${s}</span>`, { u: 0, v: P(2.4 - i * 1.1, 3.6 - i * 1.5), z: 30 }));
  cIt.forEach((x, i) => { W(S(C2[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const dc5 = dur('close5');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(1.1, 1.2) - j * P(1.0, 1.1), cls: 'disp', z: 31, style: `font-size:${P(41, 36)}px;color:${c}` }));
  W(S('close5') - 0.3); t = go(0.4); cIt.forEach(x => fadeOut(x, t, 0.4));
  words.forEach((w, j) => { W(S('close5') + dc5 * j / 3); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close5') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">Approve? Approve? Approve?</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Source: Uber newsroom, security update, 15 to 19 September 2022. Concept: CISA fact sheet on number matching, October 2022.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The phone, screens and messages are rebuilt. The number of requests and the words of the chat message were not published. The ending is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); words.forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
