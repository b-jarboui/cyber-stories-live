// uber-2022 "Approve? Approve? Approve?". Form: the countdown (a count of requests). No map.
// Facts: lessons/uber-2022/facts.md (Uber newsroom security update, 15-19 Sep 2022). The number of requests is NOT known: never shown.
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, U, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip } = K;
  const X = kit(K), { W, go, check, cross, svgMon } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;

  // ---------- illustrated scenes (rule 14): ChatGPT pictures web/art/uber-2022/scNN.png fill the frame with a slow push-in or pan.
  // Phone (9:16): the same picture cropped onto the person (focus fx/fy), never letterboxed. Objects sit on top as smaller cards.
  const IA = 1672 / 941, FW = VW * U, FH = VH * U;
  let pz = 5;
  function pic(n, init) {
    const it = el(`<div style="position:relative;width:${FW}px;height:${FH}px;overflow:hidden;background:${COL.navy}"><img src="${K.art}uber-2022/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(FW, FH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(FW - iw, FW / 2 - st.fx * iw)), y = Math.min(0, Math.max(FH - ih, FH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  const drift = (it, t0, t1, p) => to(it, t0, Math.max(1, t1 - t0), p, 'linear');
  const scrim = cover(1, 12);                                     // darkens the picture under text-heavy objects
  const CAP = P(50, 86);                                          // captions: at least 6% of the frame height
  const T4 = P(32, 58);                                           // any other text on a picture: at least 4%
  const BOT = -VH / 2 + 0.25;
  const band = (html, o = {}) => el(html, { u: 0, v: BOT, anchor: 'b', cls: 'chip', z: 40,
    style: `box-sizing:border-box;max-width:${(VW - 0.6) * U}px;white-space:normal;text-align:center;justify-content:center;font:800 ${CAP}px/1.15 var(--ui);color:${COL.ink}`, ...o });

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
  // on top of the pictures the phone becomes one big readable login card (text at least 4% of the frame height)
  const notif = el(`<div style="box-sizing:border-box;width:100%;background:rgba(255,255,255,.96);color:#1f2a37;border-radius:22px;padding:${P(18, 28)}px ${P(22, 32)}px;display:flex;flex-direction:column;gap:${P(14, 22)}px;box-shadow:0 16px 44px rgba(0,0,0,.45);white-space:normal"></div>`,
    { u: P(-4.0, 0), v: P(0.6, -2.7), w: P(5.6, 7.2), z: 33, props: { ans: 0, press: 0 } });
  { const box = notif.node.firstChild; let key = '';
    notif.fn = (tt, st) => {
      const a = st.ans > 0.5 ? 1 : st.ans < -0.5 ? -1 : 0, pr = st.press > 0.5, k = `${a}|${pr}`; if (k === key) return; key = k;
      const head = a === 1 ? `<span style="color:${COL.green}">✓ Approved</span>` : a === -1 ? `<span style="color:${COL.red}">✕ Denied</span>` : '📱 Approve this login?';
      const btn = (s, bg, c, on) => `<span style="flex:1;text-align:center;padding:${P(8, 14)}px;border-radius:14px;background:${bg};color:${c};font:700 ${T4}px var(--ui);${on ? `outline:5px solid ${c}` : ''}">${s}</span>`;
      box.innerHTML = `<div style="font:800 ${T4}px/1.15 var(--ui)">${head}</div><div style="display:flex;gap:14px">${btn('Deny', '#fee2e2', '#b91c1c', a === -1 || (pr && a !== 1))}${btn('Approve', '#dcfce7', '#15803d', a === 1)}</div>`;
    }; }
  const ask = (tt, extra) => { set(phone, tt, { req: 1, ans: 0, press: 0, stack: extra }); set(notif, tt, { ans: 0, press: 0 }); };
  const NC = { u: 0, v: P(1.0, 1.6) };                            // the login card on its own (no picture): centred
  const NS = { u: P(-4.0, 0), v: P(0.6, -2.2) };                  // on a picture: beside or below the face
  const pulse = tt => { to(notif, tt, 0.15, { s: 1.07 }); to(notif, tt + 0.15, 0.2, { s: 1 }); };
  // one big readable object at a time (no lists)
  const MW = P(1000, 720);
  const mid = (ic, s, c = COL.ink, cls = 'chip s-ice', o = {}) => el(`<div class="col center" style="align-items:center;gap:${P(12, 16)}px">${ic ? `<span style="font-size:${P(76, 100)}px;line-height:1">${ic}</span>` : ''}<span class="ui" style="font-weight:800;font-size:${P(44, 62)}px;line-height:1.18;color:${c};white-space:normal;text-align:center;max-width:${MW}px">${s}</span></div>`,
    { u: 0, v: P(-0.2, -0.4), cls, z: 31, style: `padding:${P(24, 32)}px ${P(36, 30)}px`, ...o });
  let curOne = null;
  const one = (tt, it) => { if (curOne) fadeOut(curOne, tt, 0.25); fadeIn(it, tt + 0.25, 0.4, { scale: 0.9 }); curOne = it; };

  // =====================================================================  1. THE QUESTION
  // opening picture (sc02): the phone buzzing on the desk; the login card sits beside / below the face
  const op = pic('02', { fx: P(0.55, 0.6), fy: P(0.55, 0.6) });
  W(S('open1') - 0.3); t = go(0.5); set(op, 0, { o: 1 }); drift(op, 0, S('place1') + 0.5, { zm: P(1.12, 1.14), fx: P(0.6, 0.62), fy: P(0.6, 0.64) });
  set(notif, t, NS); fadeIn(notif, t, 0.5, { scale: 0.9 }); ask(t + 0.3, 0);
  W(S('open2') + 0.6); ask(X.now, 1); pulse(X.now); W(S('open2') + 1.6); ask(X.now, 2); pulse(X.now);
  const s3 = band(`<span style="color:${COL.red}">One wrong tap can let a stranger in.</span>`);
  W(S('open3') + 0.3); fadeIn(s3, go(0.5), 0.5, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px;white-space:normal;text-align:center;width:${MW}px"><span class="chip small f-gold hd" style="font-size:${T4}px">A true story</span>` +
    `<div class="disp" style="font-size:${P(60, 72)}px">Approve? Approve? Approve?</div></div>`, { u: 0, v: P(-2.0, -3.6), cls: 'chip', z: 33 });
  W(S('open4') - 0.3); t = go(0.4); fadeOut(notif, t, 0.4); fadeOut(s3, t, 0.4); to(scrim, t, 0.5, { o: 0.35 });
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. A NORMAL LOGIN
  const date = X.hud(`<div class="col"><span class="hd" style="font-size:${T4}px;color:${COL.gold}">September 2022</span><span class="hd" style="font-size:${T4}px">Uber</span></div>`);
  const uber = el(`<div class="col center" style="align-items:center;gap:10px"><span style="font-size:${P(90, 110)}px">🚗</span><span class="disp" style="font-size:${P(48, 64)}px;white-space:normal;text-align:center;max-width:${P(560, 700)}px">Uber, the ride company</span></div>`, { u: P(-3.7, 0), v: P(-0.2, -3.5), cls: 'chip', z: 31 });
  // sc01 from here: an ordinary working day, the contractor at his laptop, phone on the desk
  const sc1 = pic('01', { fx: P(0.5, 0.58), fy: P(0.5, 0.55) });
  W(S('place1') - 0.5); t = go(0.5); fadeOut(tc, t, 0.4); fadeIn(date, t + 0.2, 0.5, { shift: [0.2, 0] }); fadeIn(uber, t + 0.3, 0.5, { scale: 0.9 });
  fadeIn(sc1, t, 0.6, { scale: 1.03 }); fadeOut(op, t + 0.65, 0.05); to(scrim, t, 0.5, { o: 0.15 }); drift(sc1, t, E('count2'), { zm: P(1.14, 1.16), fy: P(0.48, 0.55) });
  const con = el(`<div class="col center" style="align-items:center;gap:8px;white-space:normal;width:${P(600, 700)}px;text-align:center"><span style="font-size:${P(80, 100)}px">🧑‍💼</span><span class="disp" style="font-size:${P(46, 62)}px">A contractor</span><i class="em" style="font-size:${P(34, 58)}px;color:#eef2f7">does work for a company, but is not on its staff</i></div>`, { u: P(-3.7, 0), v: P(-0.2, -3.4), cls: 'chip', z: 31 });
  W(S('place2') + 0.2); t = go(0.5); fadeOut(uber, t, 0.3); fadeIn(con, t + 0.2, 0.5, { scale: 0.9 });
  // two locks: password + a yes from the phone
  // one big item at a time, beside the man (laptop: left; phone: below his face)
  const ONE = { u: P(-3.7, 0), v: P(-0.2, -3.7) };
  const big = (ic, s, c = COL.ink, cls = 'chip s-ice') => el(`<div class="col center" style="align-items:center;gap:${P(10, 14)}px"><span style="font-size:${P(84, 110)}px;line-height:1">${ic}</span><span class="ui" style="font-weight:800;font-size:${P(40, 64)}px;line-height:1.15;color:${c};white-space:normal;text-align:center;max-width:${P(520, 700)}px">${s}</span></div>`,
    { ...ONE, cls, z: 31, style: `padding:${P(22, 30)}px ${P(30, 36)}px` });
  const lock1 = big('🔑', '1. Password');
  const lock2 = big('📱', '2. A yes on the phone');
  const c1 = K.rtl ? null : band('One contractor. One work account.');
  W(S('place3') + 0.1); t = go(0.6); fadeOut(con, t, 0.3); to(scrim, t, 0.5, { o: 0 });
  if (c1) fadeIn(c1, t + 0.4, 0.4, { shift: [0, 0.1] });
  W(S('place4') + 0.1); t = go(0.8); if (c1) fadeOut(c1, t, 0.3); to(scrim, t, 0.5, { o: 0.3 });
  fadeIn(lock1, t + 0.2, 0.5, { scale: 0.85 });
  W(S('place4') + dur('place4') * 0.45); t = go(0.6); fadeOut(lock1, t, 0.25); fadeIn(lock2, t + 0.25, 0.4, { scale: 0.85 });

  // =====================================================================  3. THE PASSWORD
  const thief = big('🕵️', 'A stranger has the password', COL.red, 'chip s-red');
  W(S('steal1') + 0.2); t = go(0.6); fadeOut(lock2, t, 0.25); fadeIn(thief, t + 0.25, 0.4, { scale: 0.85 });
  // one readable card: the sold login, and what Uber says about it
  const dark = el(`<div class="bk-bar" style="height:auto;padding:${P(8, 14)}px 0;background:#1f2937;color:#cbd5e1;font:600 ${T4}px var(--ui)">a criminal market</div><div style="padding:${P(14, 20)}px ${P(20, 26)}px;display:flex;flex-direction:column;gap:${P(10, 14)}px;font:${P(36, 58)}px/1.2 var(--ui)">` +
    `<div>🔑 contractor login · <b style="color:#b91c1c">sold</b></div><i class="em" style="color:#45505e">Uber says: very likely bought on the dark web</i></div>`,
    { ...ONE, w: P(6.4, 7.4), cls: 'bank', z: 32 });
  W(S('steal2') + 0.2); t = go(0.6); fadeOut(thief, t, 0.25); fadeIn(dark, t + 0.25, 0.4, { scale: 0.92 });

  // =====================================================================  4. AGAIN AND AGAIN (the requests pile up; their number is not known)
  W(S('count1') - 0.3); t = go(0.5); [dark, date].forEach(x => fadeOut(x, t, 0.4));
  to(scrim, t, 0.5, { o: 0.15 });
  const tries = el(`<span class="disp" style="font-size:${CAP}px;color:${COL.gold};white-space:normal;text-align:center;display:block;max-width:${(VW - 0.8) * U}px">…</span>`, { u: P(1.4, 0), v: P(3.1, 5.4), cls: 'chip', z: 31, props: { k: 0 },
    fn: (tt, st, n) => { const k = Math.floor(st.k + 1e-6); n.firstChild.textContent = ['', 'Approve?', 'Approve? Approve?', 'Approve? Approve? Approve?', 'Again… and again…'][Math.min(k, 4)]; } });
  set(tries, t + 0.2, { o: 1 });
  W(S('count2')); ask(X.now, 0); to(tries, X.now, 0.05, { k: 1 }); set(notif, X.now - 0.05, NS); fadeIn(notif, X.now, 0.4, { scale: 0.9 });
  const blocked = band(`<span style="color:${COL.green}">${check(COL.green, CAP * 0.8)} At first, the phone blocked the stranger</span>`);
  // sc02: the same desk, the phone buzzing again and again; the login card sits on top
  const sc2 = pic('02', { fx: P(0.55, 0.6), fy: P(0.55, 0.6) });
  W(S('count3') - 0.2); t = go(0.6); fadeIn(sc2, t, 0.6); fadeOut(sc1, t + 0.65, 0.05);
  drift(sc2, t, S('rev1'), { zm: P(1.14, 1.16), fx: P(0.6, 0.62), fy: P(0.62, 0.64) });
  W(S('count3') + 0.6); t = go(0.6); to(phone, t, 0.3, { ans: -1 }); to(notif, t, 0.3, { ans: -1 }); fadeIn(blocked, t, 0.5, { shift: [0, 0.12] });
  W(S('count4') + 0.2); fadeOut(blocked, go(0.3), 0.3); ask(X.now, 1); to(tries, X.now, 0.05, { k: 2 });
  W(S('count4') + dur('count4') * 0.6); ask(X.now, 2); to(tries, X.now, 0.05, { k: 3 });
  W(S('count5')); ask(X.now, 3); to(tries, X.now, 0.05, { k: 4 });
  const unk = band(`<i class="em">How many times? Uber did not say.</i>`);
  fadeIn(unk, X.now + 0.6, 0.5);

  // =====================================================================  5. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(52, 64)}px;white-space:normal;text-align:center` });
  const qs = el('Stop', { u: 0, v: P(1.7, 2.3), cls: 'chip f-red hd', z: 50, style: `font-size:${T4}px;border-radius:8px` });
  const sub = el(`<i class="em" style="font-size:${T4}px;color:#eef2f7">You are not logging in.</i>`, { u: 0, v: P(-0.6, -1.0), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.8, -2.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 }); [tries, unk, notif].forEach(x => fadeOut(x, t, 0.4));
  W(S('turn') + dur('turn') * 0.45); fadeIn(sub, go(0.5), 0.5);
  W(S('turn') + dur('turn') * 0.65); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  6. ONE TAP, AND INSIDE
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, sub, ring].forEach(x => fadeOut(x, t, 0.45)); to(scrim, t, 0.45, { o: 0.45 });
  set(notif, t, { ans: 0, press: 0 }); fadeIn(notif, t + 0.3, 0.4);
  const acc = band(`<span style="color:${COL.red}">Eventually, one was accepted.</span>`);
  W(S('act1') + dur('act1') * 0.6); t = go(0.6); to(phone, t, 0.3, { ans: 1, stack: 0 }); to(notif, t, 0.3, { ans: 1 }); fadeIn(acc, t, 0.5, { shift: [0, 0.12] });
  const why = band(`<i class="em">Why? Uber does not say.</i>`);
  W(S('act2') + 0.2); t = go(0.5); fadeOut(acc, t, 0.3); fadeIn(why, t + 0.2, 0.5);
  // inside: the work tools
  // one readable card: the work tools the stranger opened (text at least 4% of the frame height)
  const BAR = `height:auto;padding:${P(8, 14)}px 0;font:600 ${T4}px var(--ui);color:#45505e`;
  // one big screen at a time, timed to the narration: staff accounts, then the chat tool
  const tA = big('👤🔓', 'Other staff accounts: opened', COL.red, 'chip s-red');
  const tB = big('💬🔓', 'Slack, the chat tool: more powers', COL.red, 'chip s-red');
  W(S('act3') - 0.2); t = go(0.6); [acc, why, notif].forEach(x => fadeOut(x, t, 0.4)); fadeIn(tA, t + 0.3, 0.5, { scale: 0.85 });
  W(S('act3') + dur('act3') * 0.5); t = go(0.6); fadeOut(tA, t, 0.25); fadeIn(tB, t + 0.25, 0.4, { scale: 0.85 });
  const tools = tB;
  // the chat group and the web pages (rev): one readable card each
  const chat = el(`<div class="bk-bar" style="${BAR}">Company chat · whole company</div><div style="padding:${P(14, 20)}px ${P(18, 24)}px;display:flex;flex-direction:column;gap:${P(10, 16)}px;font:${T4}px/1.2 var(--ui)">` +
    `<div style="display:flex;gap:12px;align-items:center"><span style="font-size:${P(40, 64)}px">🕵️</span><div class="bb them" style="filter:blur(5px);font-size:${T4}px">██████ ████ ███</div></div><b style="color:#b91c1c">The stranger writes to everyone. Many staff saw it.</b></div>`,
    { u: P(-3.7, 0), v: P(2.1, 3.5), w: P(6.4, 7.4), cls: 'bank', z: 33 });
  // sc03: the open office, staff at their screens with the chat open: the message reaches everyone
  const sc3 = pic('03', { fx: P(0.5, 0.22), fy: P(0.5, 0.6) });
  W(S('rev1') - 0.2); t = go(0.6); fadeIn(sc3, t, 0.6); fadeOut(sc2, t + 0.65, 0.05); to(scrim, t, 0.6, { o: 0 });
  [phone, tools].forEach(x => fadeOut(x, t, 0.4));
  drift(sc3, t, E('rev2'), { zm: P(1.08, 1.04), fx: P(0.5, 0.8) });
  fadeIn(chat, t + 0.6, 0.5, { scale: 0.9 });
  const page = band(`🌐 A shocking picture showed on Uber's own web pages`);
  W(S('rev2') + 0.3); t = go(0.6); fadeIn(page, t, 0.5, { shift: [0, 0.12] });

  // =====================================================================  7. HOW IT ENDED (one fact at a time)
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([phone, tools, chat, page, sc3], t);
  const head7 = el('Uber security update · September 2022', { u: 0, v: VH / 2 - P(0.7, 1.3), cls: 'chip small f-gold hd', z: 31,
    style: `font-size:${T4}px;white-space:normal;text-align:center;max-width:${(VW - 0.8) * U}px` });
  set(head7, t, { o: 1 });
  const ROWS = [['end1', '🔌', 'Many internal tools switched off, then back on', 'b'], ['end2', '🔁', 'Secret codes changed. Staff log in again.', 'b'],
    ['end3', '✅', 'No sign of card numbers or trip history reached', 'k'], ['end4', '⚠️', 'Some staff chat messages and bills-tool information downloaded', 'r'],
    ['end5', '👥', 'Uber believes: linked to a hacking group called Lapsus', 'b'], ['end6', '🛡️', 'Working with American police. Stronger second checks.', 'k']];
  const C7 = { b: COL.ink, k: COL.green, r: COL.red }, S7 = { b: 'chip s-ice', k: 'chip s-green', r: 'chip s-red' };
  const endIt = ROWS.map(([, ic, s, k]) => mid(ic, s, C7[k], S7[k]));
  curOne = null;
  ROWS.forEach(([id], i) => { W(i ? S(id) + 0.1 : t); one(go(0.6), endIt[i]); });

  // =====================================================================  8. THE TRICK (one idea at a time)
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([head7, ...endIt], t); curOne = null;
  const k0 = mid('❓', 'What was the trick?', COL.gold, 'chip s-gold');
  const k1 = mid('🔑', '✓ The password: the stranger had it', COL.red, 'chip s-red');
  const k2 = mid('📱', 'A yes from the phone: missing', COL.gold, 'chip s-gold');
  const keep = mid('🔁', 'So the stranger kept asking, until a yes came.', COL.gold, 'chip s-gold');
  one(t, k0);
  W(S('trick2') + 0.2); one(go(0.6), k1);
  W(S('trick2') + dur('trick2') * 0.55); one(go(0.6), k2);
  W(S('trick3') + 0.2); one(go(0.6), keep);

  // =====================================================================  9. ONE TAP ON NO (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([k0, k1, k2, keep], t); curOne = null;
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: `font-size:${T4}px` });
  set(imag, t, { o: 1 }); set(notif, t, { ...NC, ans: 0, press: 0, s: 1, o: 1 });
  const notme = el(line('I did not start this login.', COL.ink, P(46, 62)), { u: 0, v: P(-1.4, -1.6), z: 31, style: `white-space:normal;text-align:center;width:${MW}px` });
  W(S('back2') + 0.4); fadeIn(notme, go(0.5), 0.5, { shift: [0, 0.12] });
  const call = band(`📞 Calls security, on a number the company already has`);
  // sc04: the contractor on a phone call at his desk, making the right call; the login card sits beside or below his face
  const sc4 = pic('04', { fx: P(0.5, 0.57), fy: P(0.5, 0.5) });
  W(S('back3') - 0.2); t = go(0.6); fadeIn(sc4, t, 0.6, { scale: 1.03 }); fadeOut(notme, t, 0.3); to(notif, t, 0.6, NS);
  drift(sc4, t, S('idea1'), { zm: P(1.1, 1.12), fy: P(0.45, 0.48) });
  W(S('back3') + 0.6); t = go(0.6); to(notif, t, 0.3, { press: 1 }); to(notif, t + 0.4, 0.3, { ans: -1 });
  W(S('back3') + dur('back3') * 0.5); t = go(0.5); fadeOut(notif, t, 0.4); fadeIn(call, t, 0.5, { shift: [0, 0.12] });
  const reply = el(`<div class="bb them" style="font-size:${T4}px;max-width:none;box-shadow:0 10px 30px rgba(0,0,0,.35)">Thank you for telling us. We will lock that account now.</div>`,
    { u: P(4.2, 0), v: P(2.5, 4.0), w: P(5.0, 7.2), z: 32 });
  W(S('back4') - 0.1); fadeIn(reply, go(0.5), 0.5, { shift: [0, 0.12] });
  const out = band(`<span style="color:${COL.green}">${check(COL.green, CAP * 0.8)} One tap on no. One call. The stranger stays outside.</span>`, { cls: 'chip s-green' });
  W(S('back5') + 0.2); t = go(0.5); fadeOut(call, t, 0.3); fadeIn(out, t + 0.2, 0.5, { shift: [0, 0.12] });

  // =====================================================================  10. THE IDEA BEHIND IT (one item at a time)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, phone, notif, notme, call, reply, out, sc4], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.7, 1.3), cls: 'chip small f-gold hd', z: 30, style: `font-size:${T4}px` });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 12)}px;white-space:normal;text-align:center;width:${MW}px"><div class="disp" style="font-size:${P(60, 72)}px">Push fatigue</div>` +
    `<div class="disp" style="font-size:${P(38, 58)}px;color:${COL.gold}">also called push bombing</div></div>`, { u: 0, v: 0, z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const P3 = [['idea3', '🔑', 'The thief has your password: only your yes is missing'], ['idea4', '📱', 'Login after login: approve? approve? approve?'],
    ['idea5', '💬', 'Sometimes a call or message too: “I am IT. Just approve it.”'], ['idea6', '😩', 'A tired person taps yes, just to make it stop']];
  const pIt = P3.map(([, ic, s]) => mid(ic, s));
  curOne = name;
  P3.forEach(([id], i) => { W(S(id) + 0.1); one(go(0.6), pIt[i]); });
  const cisa = mid('🛡️', `<span style="color:${COL.gold}">2022 · CISA</span>, America's cyber defence agency, advises number matching`);
  W(S('idea7')); one(go(0.6), cisa);
  // number matching demo: one picture of the idea
  const nm = el(`<div class="lbl number-match" style="gap:${P(36, 24)}px;align-items:center;flex-direction:${P('row', 'column')};justify-content:center;white-space:normal">` +
    `<div class="col center" style="align-items:center;gap:10px"><span class="hd" style="font-size:${T4}px;color:${COL.muted}">Login screen</span><div class="bank" style="padding:16px 34px;font:700 ${P(90, 120)}px var(--hud);color:#1f2a37" data-literal>37</div></div>` +
    `<span style="font-size:${P(60, 70)}px">${K.rtl ? P('←', '↓') : P('→', '↓')}</span>` +
    `<div class="col center" style="align-items:center;gap:10px"><span class="hd" style="font-size:${T4}px;color:${COL.muted}">Your phone</span><div class="bank" style="padding:16px 24px;font:600 ${T4}px var(--ui);color:#1f2a37;max-width:${P(560, 700)}px;text-align:center">Type the number you see: <b style="border:3px solid #2d6cdf;border-radius:8px;padding:2px 12px" data-literal>37</b></div></div></div>`,
    { u: 0, v: P(-0.2, -0.4), z: 31 });
  W(S('idea8') + 0.1); one(go(0.6), nm);
  const SG = ['📱 A login you did not start', '🔁 Many requests in a row', '💬 Someone pushing you to approve'];
  const signs = SG.map(s => mid('', `<span style="color:${COL.gold}">Warning sign</span><br>${s}`, COL.red, 'chip s-red'));
  signs.forEach((x, j) => { W(S('idea9') + 0.1 + dur('idea9') * j / 3); one(go(0.6), x); });
  const DEF = [['idea10', '✕ Did not start the login? Tap Deny. Every time.'], ['idea11', '📣 Tell security at once: many requests mean someone has your password'], ['idea12', '🔑 Change that password, the way your company says']];
  const defIt = DEF.map(([, s]) => mid('', s, COL.green, 'chip s-green'));
  DEF.forEach(([id], i) => { W(S(id) + 0.1); one(go(0.6), defIt[i]); });

  // =====================================================================  11. REMEMBER (one line at a time)
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, name, ...pIt, cisa, nm, ...signs, ...defIt], t); curOne = null;
  const c0 = el('Approve? Approve? Approve?', { u: 0, v: 0, cls: 'disp', z: 30, style: `font-size:${P(60, 72)}px;white-space:normal;text-align:center;width:${MW}px` });
  one(t, c0);
  const C2 = [['close2', 'A login request you did not start? Do not tap Approve.'], ['close3', 'Check another way: the security team, on a number you know.'], ['close4', 'Tell someone, even if it happened only once.']];
  const cIt = C2.map(([, s]) => mid('', s, COL.ink, ''));
  C2.forEach(([id], i) => { W(S(id) + 0.1); one(go(0.6), cIt[i]); });
  const dc5 = dur('close5');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c]) =>
    el(s, { u: 0, v: 0, cls: 'disp', z: 31, style: `font-size:${P(76, 84)}px;color:${c};white-space:normal;text-align:center;width:${MW}px` }));
  words.forEach((w, j) => { W(S('close5') - 0.2 + dc5 * j / 3); one(go(0.4), w); });
  W(E('close5') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:${P(22, 30)}px;white-space:normal;text-align:center;width:${(VW - 0.8) * U}px">` +
    `<span class="chip small f-gold hd" style="font-size:${T4}px">A true story</span><div class="disp" style="font-size:${P(56, 66)}px">Approve? Approve? Approve?</div>` +
    `<div class="ui" style="font-size:${T4}px;color:#c7d2e0">Source: Uber newsroom, September 2022. CISA, number matching, October 2022.</div>` +
    `<i class="em" style="font-size:${T4}px;color:#c7d2e0">Screens and messages are rebuilt. The ending is imagined.</i></div>`,
    { u: 0, v: 0, z: 30 });
  one(go(0.7), endc);
}
