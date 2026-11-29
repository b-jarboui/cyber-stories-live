// arup-2024 "The Meeting Where Everyone Was Fake", film form "The meeting". Facts: lessons/arup-2024/facts.md.
// Browser version of lessons/arup-2024/scene.py (same beats, same times).
import { money } from '../arabic.js';
import { kit, trackItems } from '../kit.js';

export default function (K) {
  const tracked = trackItems(K);
  const X = kit(K);
  const { S, E, dur, P, VW, VH, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, arc, coin, tile, talk, glitch, meeting, cover, dip, art } = K;
  const HK = merc(114.17, 22.32), LN = merc(-0.13, 51.5);
  const TOTAL = 200000000, NPAY = 15;
  const V_STAGE = [HK, 3.55];                                  // camera "inside" the Hong Kong office
  const V_HK = [merc(112.0, 24.0), P(52, 36)];
  const V_HKLN = [merc(57, 40), P(155, 138)];
  const V_ACCTS = [merc(114.17, 23.4), P(34, 24)];
  const fmt = n => K.rtl ? money(n, 'HK$') : 'HK$' + Math.round(n).toLocaleString('en-US');
  let now = 0;                                                 // a cursor, like Manim's clock: W(t) waits, go(d) plays
  const W = t => (now = Math.max(now, t));
  const go = d => { const s = now; now += d; return s; };
  const smooth = a => a * a * a * (a * (6 * a - 15) + 10);

  // ---------- helpers
  const mx = VW / 2 - 0.45, TOP = VH / 2 - P(0.45, 1.2), BOT = -VH / 2 + P(1.2, 2.1);
  function hud(html, where = 'UL', o = {}) {                   // fixed corner card
    const left = !K.portrait && where[1] === 'L', right = !K.portrait && where[1] === 'R';
    const up = where[0] === 'U';
    const anchor = (up ? 't' : 'b') + (left ? 'l' : right ? 'r' : '');
    return el(html, { u: left ? -mx : right ? mx : 0, v: up ? TOP : BOT, anchor, z: 40, cls: 'chip', ...o });
  }
  const label = (p, html, dir, cls, buff = 0.32) => el(html, { world: p, dir, buff, cls: 'chip small ' + cls, z: 14 });
  const people = [[1, 'Finance chief, London'], [2, 'Colleague'], [3, 'Colleague'], [4, 'Colleague'], [5, 'Colleague'], [6, '', true]];
  const TW = P(3.0, 3.3), TH = P(1.9, 2.15), COLS = P(3, 2);
  const call = (title, u, v, o = {}) => meeting(people, { title, cols: COLS, tw: TW, th: TH, u, v, ...o });
  const backdrop = (z = 20) => cover(1, z);
  const svgEnv = (w, c = COL.gold) => `<svg width="${w}" height="${w * 0.67}" viewBox="0 0 90 60"><rect x="2" y="2" width="86" height="56" rx="6" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M4 6 L45 34 L86 6" fill="none" stroke="${c}" stroke-width="5"/></svg>`;
  const svgPhone = (h, c = COL.green) => `<svg width="${h * 0.56}" height="${h}" viewBox="0 0 50 90"><rect x="0" y="0" width="50" height="90" rx="10" fill="${c}"/><rect x="6" y="9" width="38" height="60" fill="${COL.navy}"/><circle cx="25" cy="80" r="4" fill="${COL.navy}"/></svg>`;
  const svgMon = (w, c = COL.ice) => `<svg width="${w}" height="${w * 0.84}" viewBox="0 0 50 42"><rect x="0" y="0" width="50" height="34" rx="4" fill="${c}"/><rect x="22" y="34" width="6" height="5" fill="${c}"/><rect x="12" y="38" width="26" height="4" fill="${c}"/></svg>`;
  const check = c => `<svg width="22" height="18" viewBox="0 0 26 20"><path d="M2 10 L9 17 L24 2" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const allOut = (list, t, d = 0.35) => list.forEach(x => fadeOut(x, t, d));
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));

  // =====================================================================  1. THE NUMBER
  cam(0, 0, ...V_STAGE);
  let back = backdrop(); set(back, 0, { o: 1 });
  const NUM_V = P(1.3, 2.3), d1 = dur('open1');
  const num = el('', { u: 0, v: NUM_V, z: 30, cls: 'num', style: `font-size:${K.rtl ? P(72, 43) : P(88, 52)}px;color:${COL.gold}`,
    fn: (t, st, n) => { const a = Math.max(0, Math.min(1, (t - S('open1')) / (d1 - 0.2))); n.textContent = fmt(TOTAL * (1 - Math.pow(1 - a, 4))); } });
  set(num, S('open1') - 0.15, { o: 1 });
  const usd = el('<i class="em">more than 25 million US dollars</i>', { u: 0, v: NUM_V - P(1.3, 1.0), z: 30, style: `font-size:${P(24, 18)}px` });
  fadeIn(usd, S('open2') + 0.3, 0.7, { shift: [0, 0.15] });
  W(S('open3'));
  const tTop = go(0.8), TOPV = P(2.9, 5.0);
  const SS = K.rtl && K.portrait ? 1 : 0.55;
  to(num, tTop, 0.8, { s: SS, v: TOPV });
  to(usd, tTop, 0.8, { s: SS, v: TOPV - P(1.3, 1.0) * SS });
  const m0 = call('Video call', 0, -P(0.4, 0.9), { z: 31 });
  set(m0.it, 0, { o: 0 }); fadeIn(m0.it, go(0.6), 0.6, { scale: 0.92 });
  const g0 = S('open4') + dur('open4') * 0.45;
  m0.tiles.slice(0, 5).forEach((tl, i) => talk(tl, now, g0, i * 1.7));
  const cnt = el('15 payments', { u: 0, v: P(-3.35, -5.3), z: 30, cls: 'hd', style: `font-size:${P(16, 15)}px;color:${COL.gold}` });
  fadeIn(cnt, S('open3') + dur('open3') * 0.45, 0.4);
  W(g0); const gt = go(1.6);
  m0.tiles.slice(0, 5).forEach((tl, i) => glitch(tl, gt + i * 0.13, 1.08));
  to(m0.tiles[5], go(0.3), 0.3, { ring: 1 });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(46, 33)}px;line-height:1.15">${P('The Meeting Where<br>Everyone Was Fake', 'The Meeting<br>Where Everyone<br>Was Fake')}</div>` +
    `<div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 32 });
  W(S('open5') - 0.35); allOut([num, usd, m0.it, cnt], go(0.35), 0.35);
  fadeIn(tc, go(1.75), 1.2, { shift: [0, -0.1] });

  // =====================================================================  2. AN ORDINARY OFFICE
  const hkPin = pin(HK, COL.teal);
  W(S('place1') - 0.9); fadeOut(tc, go(0.4), 0.4);
  let t = go(0.4); fadeOut(back, t, 0.4); fadeIn(hkPin, t, 0.4);
  t = go(2.0); cam(t, 2.0, ...V_HK);
  const st1 = hud(`<div class="col"><span class="hd" style="font-size:${P(22, 18)}px">Hong Kong</span><span class="hd" style="font-size:${P(16, 13)}px;color:${COL.gold}">January 2024</span></div>`);
  fadeIn(st1, go(0.9), 0.9, { shift: [0.2, 0] });
  const bld = `<svg width="22" height="20" viewBox="0 0 62 56"><path d="M2 20 L31 2 L60 20 Z" fill="${COL.teal}"/><rect x="8" y="24" width="7" height="22" fill="${COL.teal}"/><rect x="22" y="24" width="7" height="22" fill="${COL.teal}"/><rect x="36" y="24" width="7" height="22" fill="${COL.teal}"/><rect x="50" y="24" width="7" height="22" fill="${COL.teal}"/><rect x="2" y="48" width="58" height="7" fill="${COL.teal}"/></svg>`;
  const labHK = label(HK, `<span class="lbl mlab" style="font-size:15px">${bld}Hong Kong office</span>`, P('DR', 'DOWN'), 's-teal');
  fadeIn(labHK, go(0.4), 0.4);
  W(S('place2') + 1.0); fadeOut(st1, go(0.3), 0.3);
  t = go(1.9); cam(t, 1.9, ...V_HKLN);
  const lnPin = pin(LN, COL.ice);
  const labLN = () => label(LN, `<span class="mlab" style="font-size:16px"><small style="color:${COL.ice}">Head office</small>London</span>`, P('UL', 'UP'), 's-ice');
  const labLN1 = labLN();
  const tie = arc(HK, LN, { angle: -0.45, color: COL.ice, width: 2.6 });
  W(S('place2') + dur('place2') * 0.55); t = go(0.5); fadeIn(lnPin, t, 0.5); fadeIn(labLN1, t, 0.5);
  set(tie, now, { o: 0.7 }); to(tie, go(0.9), 0.9, { p: 1 });

  // =====================================================================  3. THE MESSAGE (into the office)
  const IMG_V = P(0.0, 3.6), CH = P(4.3, 3.0), ANCH = P([-1.5, -3.5], [2.0, 1.55]);
  const IMG_H = VW * 941 / 1672;
  const clerkH = [582, 543, 579], clerkW = [482, 472, 522];
  // the office: one layer (floor, picture, the clerk in three poses), grows out of Hong Kong as the camera dives in
  function officeLayer() {
    const px = x => x * 100;
    const L = (u, v) => [px(u + VW / 2), px(VH / 2 - v)];
    const [ix, iy] = L(-VW / 2, IMG_V + IMG_H / 2);
    let h = `<div style="position:absolute;inset:0;background:${COL.navy}"></div><img src="${art}office.png" style="left:${ix}px;top:${iy}px;width:${px(VW)}px">`;
    const [ax, ay] = L(...ANCH);
    for (let i = 0; i < 3; i++) {
      const hh = CH * clerkH[i] / 582, ww = hh * clerkW[i] / clerkH[i];
      h += `<img class="clerk c${i + 1}" src="${art}clerk${i + 1}.png" style="left:${ax - px(ww)}px;top:${ay - px(hh)}px;height:${px(hh)}px;opacity:${i ? 0 : 1}">`;
    }
    const o = el(h, { u: 0, v: 0, z: 5, cls: 'office', style: `width:${VW * 100}px;height:${VH * 100}px;overflow:hidden`, props: { pose: 1 } });
    const imgs = [...o.node.querySelectorAll('.clerk')];
    o.poses = [[0, 1]];                                         // [time, pose]
    o.fn = tt => { let p = 1; for (const [a, b] of o.poses) if (tt >= a) p = b; imgs.forEach((im, i) => { im.style.opacity = i + 1 === p ? 1 : 0; }); };
    o.pose = (tt, p) => o.poses.push([tt, p]);
    return o;
  }
  const SCREEN = [ANCH[0] - 0.17 * CH, ANCH[1] + 0.72 * CH], HEAD = [ANCH[0] - 0.55 * CH, ANCH[1] + 0.9 * CH];
  const office = officeLayer();
  W(S('place3') - 0.3); t = go(2.0);
  cam(t, 2.0, ...V_STAGE);
  [hkPin, labHK, lnPin, labLN1, tie].forEach(x => fadeOut(x, t, 0.8));
  set(office, t, { o: 0, s: 0.05 }); to(office, t, 2.0, { o: 1, s: 1 });
  const tag = el(`<div class="col" style=""><span class="hd" style="font-size:12px;color:${COL.gold}">Hong Kong</span><span class="hd" style="font-size:16px">Finance office</span></div>`,
    { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip', z: 16 });
  fadeIn(tag, go(0.3), 0.3);
  const WIN = P([3.55, 0.2], [0.0, K.rtl ? -2.5 : -2.1]), WIN_W = P(6.3, 7.2);
  const mail = el(`<div class="bar"><span class="dots"><i></i><i></i><i></i></span>Inbox</div><div class="body">` +
    `<div class="who p-head"><span class="ava">D</span>Chief Financial Officer <span class="tag p-ldn">London</span></div>` +
    `<div class="sub p-sub">A secret payment</div>` +
    ['Hello,', 'I need you to make a payment.', 'It is secret. Do not tell anyone.', 'Thank you.'].map((s, i) => `<div class="ln p-l${i}">${s}</div>`).join('') +
    `<div class="note p-note"${K.rtl ? ' hidden style="display:none"' : ''}>Rebuilt for this lesson. The real wording was not published.</div></div>`,
    { u: WIN[0], v: WIN[1], w: WIN_W, z: 15, cls: 'mail', props: { head: 0, ldn: 0, sub: 0, l0: 0, l1: 0, l2: 0, l3: 0, note: 0 } });
  {
    const q = s => mail.node.querySelector(s);
    const parts = { head: q('.p-head'), ldn: q('.p-ldn'), sub: q('.p-sub'), l0: q('.p-l0'), l1: q('.p-l1'), l2: q('.p-l2'), l3: q('.p-l3'), note: q('.p-note') };
    mail.fn = (tt, st) => { for (const k in parts) { parts[k].style.opacity = st[k]; if (k !== 'ldn' && k !== 'note') parts[k].style.transform = `translateX(${(1 - st[k]) * 15}px)`; } };
  }
  const env = el(svgEnv(70), { u: SCREEN[0], v: SCREEN[1], z: 18 });
  t = go(0.6);
  fadeIn(env, t, 0.6, { scale: 0.4 }); office.pose(t + 0.3, 2);
  t = go(0.7); to(env, t, 0.7, { u: WIN[0], v: WIN[1], s: 1.6 });
  t = go(0.45); fadeOut(env, t, 0.45, { scale: 4 }); fadeIn(mail, t, 0.45, { scale: 0.92 });
  W(S('mail1') + dur('mail1') * 0.45); to(mail, go(0.5), 0.5, { head: 1 });
  W(S('mail1') + dur('mail1') * 0.82); to(mail, go(0.4), 0.4, { ldn: 1 });
  W(S('mail2') + 0.2); to(mail, go(0.5), 0.5, { sub: 1 });
  for (let j = 0; j < 4; j++) to(mail, go(0.3), 0.3, { ['l' + j]: 1 });
  to(mail, go(0.2), 0.2, { note: 1 });
  const AP = K.rtl && K.portrait;   // Arabic phone: bubble sits on the empty wall left of the clerk, window clear of the picture
  const doubt = el('Is this a trick?', { u: AP ? -0.5 : HEAD[0] + P(-0.43, 0.43), v: AP ? HEAD[1] + 0.25 : HEAD[1] + P(0.85, K.rtl ? -0.7 : 0.3), anchor: P('bl', 'br'), cls: 'bub paper' + P('', ' r'), z: 17,
    style: `border-color:${COL.red};font-size:${P(18, 16)}px` });
  W(S('mail3') + dur('mail3') * 0.35); t = go(0.5); fadeIn(doubt, t, 0.5, { scale: 0.8 }); office.pose(t + 0.25, 3);

  // =====================================================================  4. THE VIDEO CALL
  const m1 = call('Video call  ·  London and Hong Kong', 0, P(-0.15, -1.25), { z: 31, ringColor: COL.ice });
  set(m1.it, 0, { o: 0 });
  const dim = cover(1, 25); set(dim, 0, { o: 0 });
  W(S('vid1') + 0.1); t = go(0.7);
  to(dim, t, 0.7, { o: 0.55 }); fadeOut(mail, t, 0.7); fadeIn(m1.it, t, 0.7, { scale: 0.9 }); office.pose(t + 0.35, 2);
  const talk1 = now;
  W(S('vid2') + 0.5); to(m1.tiles[0], go(0.5), 0.5, { ring: 1 });
  const ok = (s) => `<span class="lbl ui" style="font-size:15px">${check(COL.green)}${s}</span>`;
  const okV = m1.bottom - P(0.45, 0.55);
  const ok1 = el(ok('Looks real'), { u: P(-1.3, K.rtl ? 0 : -1.6), v: okV, cls: 'chip small s-green', z: 34 });
  const ok2 = el(ok('Sounds real'), { u: P(1.3, K.rtl ? 0 : 1.6), v: K.rtl && K.portrait ? okV - 0.95 : okV, cls: 'chip small s-green', z: 34 });
  W(S('vid3') + 0.2); t = go(0.4); fadeIn(ok1, t, 0.4, { scale: 0.8 }); to(m1.tiles[0], t, 0.4, { ring: 0 });
  W(S('vid3') + dur('vid3') * 0.55); fadeIn(ok2, go(0.4), 0.4, { scale: 0.8 });
  W(S('vid4') + 0.1); t = go(0.5); fadeOut(doubt, t, 0.5, { scale: 0.6 }); office.pose(t + 0.25, 1);
  const youC = m1.centers[5];
  const hi = el('Hello!', { u: youC[0] - 0.4, v: youC[1] + TH / 2 + 0.1, anchor: 'bl', cls: 'bub', z: 35, style: `border-color:${COL.green};font-size:17px` });
  W(S('vid5') + 0.1); t = go(0.4); fadeIn(hi, t, 0.4, { scale: 0.8 }); fadeOut(ok1, t, 0.4); fadeOut(ok2, t, 0.4);
  m1.tiles.slice(0, 5).forEach((tl, i) => talk(tl, talk1, t, i * 1.7));
  W(S('vid5') + dur('vid5') * 0.35); t = go(0.3); fadeOut(hi, t, 0.3);
  const talk2 = now;
  const orders = [['Pay', 0], ['Today', 1], ['Keep it secret', 3]].map(([s, i]) =>
    el(s, { u: m1.centers[i][0], v: m1.centers[i][1] + TH / 2 - 0.3, cls: 'chip small f-gold hd', z: 35, style: 'font-size:12px' }));
  t = go(1.2); orders.forEach((o, i) => fadeIn(o, t + i * 0.3, 0.55, { scale: 0.7 }));
  W(E('vid5') - 0.4); t = go(0.2); orders.forEach(o => fadeOut(o, t, 0.2));
  m1.tiles.slice(0, 5).forEach((tl, i) => talk(tl, talk2, t, i * 1.7));
  const ended = el('Meeting ended', { u: 0, v: P(-0.15, -1.25), cls: 'chip f-black hd', z: 36, style: 'font-size:18px' });
  t = go(0.4); m1.tiles.slice(0, 5).forEach(tl => to(tl, t, 0.4, { dim: 0.12 })); fadeIn(ended, t, 0.4);

  // =====================================================================  5. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 31)}px` });
  const qs = el('Stop', { u: 0, v: P(0.5, 0.6) + P(0.95, 0.75), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 16)}px;border-radius:8px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(0.5, 0.6) - P(1.15, 0.95), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.85 }); office.pose(t + 0.25, 3);
  fadeIn(qs, go(0.3), 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.62); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  6. FIFTEEN PAYMENTS
  W(S('act1') - 0.5); t = go(0.45);
  [shade, qt, qs, ring, m1.it, ended, dim].forEach(x => fadeOut(x, t, 0.45)); office.pose(t + 0.2, 1);
  // the payments happen on the bank screen, in the office (no map here)
  W(Math.max(now + 0.3, S('act1') + dur('act1') * 0.55));
  const srcPin = pin(HK, COL.teal), labSrc = label(HK, '', 'DOWN', 's-teal');   // (not shown in this version)
  const pdim = cover(1, 24);
  const rowsA = Array.from({ length: NPAY }, (_, i) => K.rtl ? [`دفعة ${i + 1}`, `حساب ${i % 5 + 1} · هونغ كونغ`] : [`Payment ${i + 1}`, `Account ${i % 5 + 1} · Hong Kong`]);
  const bk = X.bank({ cols: ['Payment', 'To'], rows: rowsA, u: P(2.75, 0), v: P(-0.25, K.rtl ? -0.8 : -2.35), w: P(7.3, 7.4), z: 30, show: K.rtl && K.portrait ? 3 : 6,
    top: k => `<span class="num" style="font-size:44px;color:#b45309">${k}</span><span class="hd" style="font-size:13px;color:#6b7785;line-height:1.4">${K.rtl ? 'من 15 دفعة<br>إلى 5 حسابات مصرفية في هونغ كونغ' : 'of 15 payments<br>to 5 bank accounts in Hong Kong'}</span>` });
  t = go(0.6); to(pdim, t, 0.6, { o: 0.45 }); fadeIn(bk, t, 0.6, { shift: [0, 0.2] });
  const tPay = Math.max(now, S('act2') + 0.3), rt = Math.max(2.5, S('act3') - tPay - 0.2);
  to(bk, tPay, rt, { n: NPAY }, 'linear');
  const busy = el(`<div class="lbl" style="gap:18px">${svgEnv(40, COL.ice)}${svgPhone(46, COL.ice)}${svgMon(46)}<span class="ui" style="font-size:${P(17, 22)}px;white-space:normal;width:${P(300, 420)}px">More emails, messages and one-to-one video calls</span></div>`,
    { u: P(2.75, 0), v: P(3.35, K.rtl ? -5.55 : -5.6), cls: 'chip s-ice', z: 31 });
  W(S('act3') + 0.3); fadeIn(busy, go(0.6), 0.6, { shift: [0, 0.15] });
  const veil = cover(1, 44);
  const big = el(fmt(TOTAL), { u: 0, v: P(0.4, 0.6), cls: 'num', z: 45, style: `font-size:${K.rtl ? P(69, 42) : P(81, 47)}px;color:${COL.gold}` });
  W(S('act4') - 0.1); t = go(0.6); to(veil, t, 0.6, { o: 0.72 }); fadeIn(big, t, 0.6, { scale: 0.6 });

  // =====================================================================  7. THE TRUTH
  W(S('rev1') - 0.5); t = go(0.4); [veil, big, bk, busy, pdim, tag].forEach(x => fadeOut(x, t, 0.4));
  t = go(1.6); cam(t, 1.6, ...V_HKLN); to(office, t, 1.1, { o: 0, s: 0.05 }, 'in');
  const lnPin2 = pin(LN, COL.ice), labLN2 = labLN();
  const wk = hud(`<span class="hd" style="font-size:${P(18, 15)}px;color:${COL.gold}">About a week later</span>`);
  t = go(0.4); [lnPin2, labLN2, wk].forEach(x => fadeIn(x, t, 0.4));
  const ask = arc(HK, LN, { angle: -0.45, color: COL.ink, width: 3.5 });
  t = go(Math.max(0.6, S('rev2') + 0.2 - now)); set(ask, t, { o: 1 }); to(ask, t, now - t, { p: 1 });
  go(0.2);
  const stampF = el('A trick by thieves', { world: LN, z: 30, cls: 'stamp', r: -7, clamp: true, props: { du: 0.6, dv: -1.2 } });
  W(S('rev2') + dur('rev2') * 0.45); fadeIn(stampF, go(0.35), 0.35, { scale: 1.8 });
  // back to the call: every face was fake
  W(S('rev3') - 0.4); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt([lnPin2, labLN2, wk, ask, stampF, srcPin, labSrc], t);
  back = backdrop(); set(back, t, { o: 1 });
  const polPic = X.scenePic('scenes/police.png', { z: 21 }), polDim = cover(1, 22);
  set(polPic, t, { o: 1 }); set(polDim, t, { o: 0.62 });
  const m2 = call('Video call  ·  London and Hong Kong', 0, P(0.2, 0.9), { z: 31 });
  const pol = el('Police', { u: 0, v: VH / 2 - P(0.55, 1.6), cls: 'chip small f-ice hd', z: 32, style: 'font-size:13px' });
  set(m2.it, 0, { o: 0 }); set(m2.it, t, { o: 1 }); set(pol, t, { o: 1 });
  W(S('rev3') + dur('rev3') * 0.5); const gt2 = go(2.0);
  m2.tiles.slice(0, 5).forEach((tl, i) => glitch(tl, gt2 + i * 0.222, 1.11));
  const ai = el(`<div class="col center"><span class="hd" style="font-size:${P(16, 14)}px">Fake faces, fake voices</span><i class="em" style="font-size:${P(16, 14)}px">made with artificial intelligence</i></div>`,
    { u: 0, v: P(-3.1, -4.8), cls: 'chip s-red', z: 33 });
  W(S('rev4') + dur('rev4') * 0.5); fadeIn(ai, go(0.5), 0.5, { shift: [0, 0.15] });
  const bel = el('Police believe', { u: 0, v: P(2.6, 3.6), cls: 'chip small f-gold hd', z: 35, style: 'font-size:13px' });
  W(S('rev5') + 0.2); t = go(0.4); [ai, m2.it, pol].forEach(x => fadeOut(x, t, 0.4)); fadeIn(bel, t, 0.4);
  const vw = P(11.0, 7.4), thW = (vw - 0.7) / 3;
  const vidsT = el('Videos online', { u: 0, v: P(0.75, 0.55), cls: 'hd', z: 34, style: `font-size:14px;color:${COL.muted}` });
  const vids = [1, 2, 3].map((n, i) => el(`<div style="position:relative;width:${thW * 100}px;height:${thW * 59}px;background:#1b2738;border-radius:10px;overflow:hidden">` +
    `<img src="${art}cast/p${n}_a.png" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:92%">` +
    `<svg style="position:absolute;right:10px;top:10px" width="22" height="24" viewBox="0 0 22 24"><path d="M2 2 L20 12 L2 22 Z" fill="${COL.red}"/></svg></div>`,
    { u: -vw / 2 + thW / 2 + i * (thW + 0.35), v: P(-0.6, -0.85), z: 34 }));
  W(S('rev5') + dur('rev5') * 0.45); t = go(1.2);
  [vidsT, ...vids].forEach((x, i) => fadeIn(x, t + i * 0.25, 0.5, { shift: [0, 0.2] }));
  const strip = el(`<div class="col" style="align-items:center;gap:22px"><div class="lbl" style="gap:8px">${'<i style="display:block;width:90px;height:60px;border:2px solid #eef2f7;border-radius:5px;background:#1b2738"></i>'.repeat(6)}</div>` +
    `<span class="lbl hd" style="font-size:14px"><i style="display:block;width:20px;height:20px;border-radius:50%;background:${COL.red}"></i>Recorded before the call</span></div>`,
    { u: 0, v: P(-0.4, K.rtl ? -2.4 : -0.6), z: 34, s: P(1.4, 1.15) });
  W(S('rev6') + 0.2); t = go(0.6); [vidsT, ...vids].forEach(x => fadeOut(x, t, 0.5)); fadeIn(strip, t + 0.1, 0.6, { shift: [-0.5, 0] });
  go(0.4);

  // =====================================================================  8. HOW IT ENDED
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([bel, strip, polPic, polDim], t);
  // a timeline instead of the map: four dates appear one by one
  const STOPS = [['January 2024', '15 payments are sent'], ['29 January', 'Police receive the report'], ['Early February', 'Police tell the public'], ['May 2024', 'The company is named: Arup']];
  const TL_W = P(11.6, 0), TL_H = P(0, 8.4), TL0 = P([-5.8, 0.6], [-2.6, 3.9]);
  const tline = el(`<div style="position:relative;width:${P(TL_W * 100, 8)}px;height:${P(8, TL_H * 100)}px;background:#2a3b57;border-radius:4px"><div class="fill" style="position:absolute;left:0;top:0;${P('height:100%;width:0', 'width:100%;height:0')};background:${COL.gold};border-radius:4px"></div></div>`,
    { u: P(0, TL0[0]), v: P(TL0[1], TL0[1] - TL_H / 2), z: 30, props: { f: 0 }, fn: (tt, st, n) => { n.querySelector('.fill').style[P('width', 'height')] = st.f * 100 + '%'; } });
  const stops = STOPS.map(([d, s], i) => {
    const pos = P([TL0[0] + i * TL_W / 3, TL0[1]], [TL0[0], TL0[1] - i * TL_H / 3]);
    const dot = el(`<i style="display:block;width:26px;height:26px;border-radius:50%;background:${COL.gold};box-shadow:0 0 0 8px rgba(251,191,36,.2)"></i>`, { u: pos[0], v: pos[1], z: 31 });
    const txt = el(`<div class="col${P(' center', '')}" style="${P('align-items:center;', '')}gap:6px;white-space:normal;width:${P(260, 440)}px"><span class="hd" style="font-size:${P(17, 22)}px;color:${COL.gold}">${d}</span><span style="font-family:var(--disp);font-size:${P(22, 28)}px">${s}</span></div>`,
      { u: P(pos[0], pos[0] + 0.45), v: P(pos[1] - 1.0, pos[1]), anchor: P('c', 'l'), z: 31 });
    return [dot, txt];
  });
  const tlT = el(`<span class="hd" style="font-size:${P(16, 22)}px">How it ended</span>`, { u: 0, v: P(2.7, 5.6), z: 31 });
  const startT = Math.max(now, t + 0.4);
  fadeIn(tlT, startT, 0.4); fadeIn(tline, startT, 0.4); fadeIn(stops[0][0], startT + 0.2, 0.4, { scale: 0.4 }); fadeIn(stops[0][1], startT + 0.3, 0.4, { shift: [0, 0.12] });
  const gone = el('The money is already gone', { u: 0, v: P(-2.6, -6.0), cls: 'chip s-red hd', z: 40, style: `font-size:${P(15, 20)}px;color:${COL.red}` });
  const stopAt = (i, tt) => { to(tline, tt, 0.6, { f: i / 3 }); fadeIn(stops[i][0], tt + 0.5, 0.4, { scale: 0.4 }); fadeIn(stops[i][1], tt + 0.6, 0.4, { shift: [0, 0.12] }); };
  W(S('end1') + 0.2); stopAt(1, go(1.0));
  W(S('end1') + dur('end1') * 0.6); fadeIn(gone, go(0.4), 0.4);
  W(S('end2') + 0.1); stopAt(2, go(1.0));
  W(S('end3') + 0.2); stopAt(3, go(1.0));
  const said = el(`<span class="lbl ui" style="font-size:${P(17, 22)}px">${check(COL.green)}No computer system was broken into</span>`, { u: 0, v: P(-2.6, -6.0), cls: 'chip s-green', z: 40 });
  W(S('end4') + 0.2); t = go(0.5); fadeOut(gone, t, 0.3); fadeIn(said, t, 0.5, { shift: [0, 0.15] });
  const endItems = [tline, tlT, said, gone, ...stops.flat()];

  // =====================================================================  9. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt(endItems, t);
  const boss = tile(1, 'Finance chief, London', { w: P(6.4, 7.2), h: P(4.0, 4.5), u: P(-3.2, 0), v: P(0.1, 2.2), z: 30, o: 0 });
  set(boss, t, { o: 1 });
  const SIDE = P([3.55, 0.15], [0, -4.2]);
  const line = (s, c, size, it = false) => `<div class="${it ? '' : 'disp'}" style="font-size:${size}px;color:${c};${it ? 'font-family:var(--disp);font-style:italic' : ''}">${s}</div>`;
  const side = rows => el(`<div class="col center" style="gap:14px">${rows}</div>`, { u: SIDE[0], v: SIDE[1], z: 30 });
  const fs = P(37, 31);
  const s1a = side(line('A face you trust.', COL.ink, fs)), s1b = side(line('A voice you trust.', COL.ink, fs));
  s1a.init.v += 0.4; s1b.init.v -= 0.4;
  const s2 = side(line('Workers rarely', COL.ink, fs) + line('interrupt a boss.', COL.red, fs));
  const s3 = side(line('A video call', COL.ink, P(36, 30)) + line('is not proof.', COL.red, P(36, 30)));
  const s3c = el(line('Only a real check is.', COL.green, P(27, 22), true), { u: SIDE[0], v: SIDE[1] - (K.rtl ? P(1.65, 1.6) : P(1.0, 0.9)), z: 30 });
  const tb = now; talk(boss, tb, S('trick3') + dur('trick3') * 0.4, 0.3);
  W(S('trick1') + dur('trick1') * 0.45); fadeIn(s1a, go(0.5), 0.5, { shift: [0, 0.12] });
  fadeIn(s1b, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('trick2') + 0.1); t = go(0.3); fadeOut(s1a, t, 0.3); fadeOut(s1b, t, 0.3);
  fadeIn(s2, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('trick3') + 0.1); fadeOut(s2, go(0.3), 0.3);
  fadeIn(s3, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('trick3') + dur('trick3') * 0.4); glitch(boss, go(1.0), 1.0);
  W(S('trick3') + dur('trick3') * 0.72); fadeIn(s3c, go(0.4), 0.4, { shift: [0, 0.12] });

  // =====================================================================  10. ONE CHECK (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.4);
  dip(t, ...V_STAGE);
  hideAt([back, boss, s3, s3c], t);
  const office2 = officeLayer(); set(office2, t, { o: 1 });
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 16, style: 'font-size:14px' });
  set(imag, t, { o: 1 });
  const m3 = call('Video call  ·  London and Hong Kong', P(3.4, 0), P(0.6, -1.9), { z: 16, scale: 0.55 });
  set(m3.it, 0, { o: 0 });
  W(S('back2') + 0.2); t = go(0.5); fadeIn(m3.it, t, 0.5, { scale: 0.9 });
  const tk3 = now;
  const stp = el('Stop', { u: P(3.4, 0), v: P(0.6, -1.9), cls: 'chip f-red hd', z: 20, style: 'font-size:19px;border-radius:8px' });
  W(S('back2') + dur('back2') * 0.75); t = go(0.3); fadeIn(stp, t, 0.3, { scale: 1.8 }); office2.pose(t + 0.15, 3);
  m3.tiles.slice(0, 5).forEach((tl, i) => talk(tl, tk3, t, i * 1.7));
  const ph = el(svgPhone(110), { u: SCREEN[0] + P(-2.2, -3.1), v: SCREEN[1] + P(1.0, 0.5), z: 18 });
  W(S('back3') + 0.2); t = go(0.4); fadeOut(m3.it, t, 0.4); fadeOut(stp, t, 0.4); fadeIn(ph, t, 0.4, { scale: 0.5 });
  W(S('back3') + dur('back3') * 0.45); t = go(1.6);
  cam(t, 1.6, ...V_HKLN); to(office2, t, 1.1, { o: 0, s: 0.05 }, 'in'); fadeOut(imag, t, 0.6); fadeOut(ph, t, 0.6);
  const hkP4 = pin(HK, COL.teal), lnP4 = pin(LN, COL.ice);
  const labHK4 = label(HK, '<span class="mlab" style="font-size:15px">Hong Kong</span>', 'DOWN', 's-teal');
  const labLN4 = labLN();
  const imag2 = P(hud(`<span class="hd" style="font-size:15px">Imagine</span>`, 'UR', { cls: 'chip small f-green' }),
    el('Imagine', { u: 0, v: VH / 2 - 0.75, cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' }));
  const callArc = arc(HK, LN, { angle: -0.45, color: COL.green, width: 4.5 });
  t = now; [hkP4, lnP4, labHK4, labLN4, imag2].forEach(x => set(x, t, { o: 1 }));
  t = go(0.6); set(callArc, t, { o: 1 }); to(callArc, t, 0.6, { p: 1 });
  const typing = (it, t0, d, text) => { it.fn = (tt, st, n) => { n.querySelector('.tx').textContent = K.reveal(text, (tt - t0) / d); }; };
  const q1 = 'Did the finance chief really ask for a secret payment?';
  const b1 = el(`<span class="tx"></span>`, { u: K.rtl ? P(2.25, 0.9) : P(-1.0, 0), v: K.rtl ? P(1.65, 2.0) : P(-1.6, -2.2), cls: K.rtl ? 'bub r' : 'bub', z: 42, style: `border-color:${COL.green};width:${P(420, K.rtl ? 540 : 360)}px;min-height:${P(80, 76)}px;font-size:${P(19, 17)}px` });
  W(S('back4') - 0.1); fadeIn(b1, go(0.3), 0.3, { scale: 0.9 });
  t = go(Math.max(0.8, dur('back4') - 0.4)); typing(b1, t, now - t, q1);
  const q2 = 'No. Nobody asked for that.';
  const b2 = el(`<span class="tx"></span>`, { u: K.rtl ? P(-2.25, -0.9) : P(2.0, 0), v: K.rtl ? P(-1.65, -2.0) : P(1.4, 2.6), cls: K.rtl ? 'bub' : 'bub r', z: 42, style: `border-color:${COL.ice};width:${P(330, 320)}px;font-size:${P(20, 18)}px` });
  W(S('back5') - 0.15); fadeIn(b2, go(0.3), 0.3, { scale: 0.9 });
  t = go(Math.max(0.5, dur('back5') - 0.3)); typing(b2, t, now - t, q2);
  const zero = hud(`<div class="col center"><span class="hd" style="font-size:12px;color:${COL.muted}">lost</span><span class="num" style="font-size:${P(44, 37)}px;color:${COL.green}">HK$0</span></div>`,
    P('DR', 'DL'), { cls: 'chip s-green' });
  W(S('back6') + 0.1); t = go(0.3); fadeOut(b1, t, 0.3); fadeOut(b2, t, 0.3);
  W(S('back6') + dur('back6') * 0.5); fadeIn(zero, go(0.45), 0.45, { scale: 0.8 });

  // =====================================================================  12. THE IDEA BEHIND IT (about one minute of concept)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt([hkP4, lnP4, labHK4, labLN4, imag2, callArc, zero], t);
  back = backdrop(); set(back, t, { o: 1 });
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  // the name of the trick
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 32)}px">Business email compromise</div>` +
    `<div class="disp" style="font-size:${P(34, 26)}px;color:${COL.gold}">“boss fraud”</div></div>`, { u: 0, v: P(1.2, 3.0), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  W(S('idea2') + dur('idea2') * 0.6); go(0);
  // who the thief pretends to be: a boss or a supplier (both faces turn grey: not real)
  const IW = P(2.6, 2.6), IH = P(1.7, 1.7);
  const fakeBoss = tile(1, 'Your boss?', { w: IW, h: IH, u: P(-1.5, -1.5), v: P(-1.0, 0.4), z: 30, o: 0 });
  const fakeSup = tile(4, 'A supplier?', { w: IW, h: IH, u: P(1.5, 1.5), v: P(-1.0, 0.4), z: 30, o: 0 });
  W(S('idea3')); t = go(0.5); fadeIn(fakeBoss, t, 0.5, { scale: 0.9 }); fadeIn(fakeSup, t + 0.25, 0.5, { scale: 0.9 });
  talk(fakeBoss, t, S('idea3') + dur('idea3') * 0.7, 0); talk(fakeSup, t, S('idea3') + dur('idea3') * 0.7, 0.6);
  const pret = el('The thief pretends', { u: 0, v: P(-2.55, -1.3), cls: 'chip s-red hd', z: 31, style: `font-size:${P(16, 22)}px;color:${COL.red}` });
  W(S('idea3') + dur('idea3') * 0.55); t = go(0.9); fadeIn(pret, t, 0.4);
  glitch(fakeBoss, t, 0.9); glitch(fakeSup, t + 0.15, 0.9);
  // the goal: money
  const goal = el(`<div class="lbl${K.rtl ? ' arup-money-flow' : ''}" style="gap:18px"><span class="hd" style="font-size:${P(17, 15)}px">You</span>` +
    `<svg class="flow-path" width="${P(170, 110)}" height="24" viewBox="0 0 170 24"><path d="M2 12 H158" stroke="${COL.gold}" stroke-width="4"/><path d="M150 3 L166 12 L150 21 Z" fill="${COL.gold}"/></svg>` +
    `<span class="num" style="font-size:${P(32, 26)}px;color:${COL.gold}">$ $ $</span>` +
    `<svg class="flow-path" width="${P(170, 110)}" height="24" viewBox="0 0 170 24"><path d="M2 12 H158" stroke="${COL.gold}" stroke-width="4"/><path d="M150 3 L166 12 L150 21 Z" fill="${COL.gold}"/></svg>` +
    `<span class="hd" style="font-size:${P(17, 15)}px;color:${COL.red}">Thief</span></div>`, { u: 0, v: P(-1.0, K.rtl ? -1.1 : 0.4), z: 31 });
  W(S('idea4')); t = go(0.5); [fakeBoss, fakeSup, pret].forEach(x => fadeOut(x, t, 0.4)); fadeIn(goal, t + 0.3, 0.5, { shift: [-0.3, 0] });
  // how big: FBI numbers for 2024
  const LOSS = 2770000000;
  const loss = el('', { u: 0, v: P(-0.6, 0.6), cls: 'num', z: 31, style: `font-size:${P(64, 40)}px;color:${COL.gold}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('idea5') - 0.3) / 2.2)); n.textContent = K.rtl ? money(LOSS * (1 - Math.pow(1 - a, 4)), 'US$') : 'US$' + Math.round(LOSS * (1 - Math.pow(1 - a, 4))).toLocaleString('en-US'); } });
  const lossT = el(`<div class="col center"><span class="hd" style="font-size:${P(15, 20)}px">Reported to the FBI in 2024</span><i class="em" style="font-size:${P(18, 22)}px">losses to business email compromise, United States</i></div>`,
    { u: 0, v: P(-1.8, -0.9), z: 31 });
  W(S('idea5')); t = go(0.4); fadeOut(goal, t, 0.3); fadeIn(loss, t + 0.2, 0.4); fadeIn(lossT, t + 0.8, 0.5);
  // AI copies faces and voices from videos online
  const aiV = [1, 2, 3].map((n, i) => el(`<div style="position:relative;width:${P(150, 140)}px;height:${P(92, 86)}px;background:#1b2738;border-radius:10px;overflow:hidden">` +
    `<img src="${art}cast/p${n}_a.png" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:92%">` +
    `<svg style="position:absolute;right:8px;top:8px" width="18" height="20" viewBox="0 0 22 24"><path d="M2 2 L20 12 L2 22 Z" fill="${COL.red}"/></svg></div>`,
    { u: P(-3.6 + i * 1.7, -2.4 + i * 2.4), v: P(-1.0, 1.5), z: 31 }));
  const aiArrow = el(`<svg class="${K.portrait ? '' : 'flow-path'}" width="${P(120, 26)}" height="${P(26, 90)}" viewBox="0 0 ${P('120 26', '26 90')}">${P(
    `<path d="M2 13 H104" stroke="${COL.ice}" stroke-width="4"/><path d="M100 3 L118 13 L100 23 Z" fill="${COL.ice}"/>`,
    `<path d="M13 2 V74" stroke="${COL.ice}" stroke-width="4"/><path d="M3 70 L13 88 L23 70 Z" fill="${COL.ice}"/>`)}</svg>`,
    { u: P(1.3, 0), v: P(-1.0, 0.05), z: 31 });
  const aiFake = tile(1, 'Copy', { w: P(2.4, 2.4), h: P(1.55, 1.55), u: P(3.6, 0), v: P(-1.0, -1.5), z: 31, o: 0 });
  const aiLab = el(`<span class="hd" style="font-size:${P(15, 20)}px;white-space:normal;text-align:center;display:block;width:${P(900, 700)}px">Artificial intelligence copies a face and a voice</span>`, { u: 0, v: P(-2.6, -2.9), z: 31 });
  W(S('idea6')); t = go(0.5); [loss, lossT].forEach(x => fadeOut(x, t, 0.4));
  aiV.forEach((x, i) => fadeIn(x, t + 0.2 + i * 0.2, 0.4, { shift: [0, 0.15] }));
  W(S('idea6') + dur('idea6') * 0.45); t = go(0.6); fadeIn(aiArrow, t, 0.4, { shift: [-0.2, 0] }); fadeIn(aiFake, t + 0.3, 0.5, { scale: 0.85 }); fadeIn(aiLab, t + 0.3, 0.5);
  talk(aiFake, t + 0.6, E('idea6') + 0.3, 0);
  // four steps
  const STEPS = [
    ['1', 'Someone you trust asks', `<svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="15" r="9" fill="${COL.ice}"/><path d="M5 42 C6 28 38 28 39 42 Z" fill="${COL.ice}"/></svg>`],
    ['2', 'Urgent and secret', `<svg width="44" height="44" viewBox="0 0 44 44"><circle cx="22" cy="23" r="17" fill="none" stroke="${COL.gold}" stroke-width="4"/><path d="M22 12 V23 L30 28" stroke="${COL.gold}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`],
    ['3', 'A new account, or skip the usual steps', `<svg width="44" height="44" viewBox="0 0 44 44"><rect x="3" y="10" width="38" height="26" rx="4" fill="none" stroke="${COL.gold}" stroke-width="4"/><rect x="3" y="16" width="38" height="5" fill="${COL.gold}"/><path d="M30 28 H36" stroke="${COL.gold}" stroke-width="4"/></svg>`],
    ['4', 'The money moves fast, hard to get back', `<svg width="44" height="44" viewBox="0 0 44 44"><path d="M4 22 H34" stroke="${COL.red}" stroke-width="4"/><path d="M28 12 L40 22 L28 32" stroke="${COL.red}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M4 12 H16 M4 32 H16" stroke="${COL.red}" stroke-width="3" opacity=".6"/></svg>`],
  ];
  const cw = P(2.95, 7.2), chh = P(2.3, 1.4);
  const stepIt = K.rtl ? STEPS.map(([n, label, icon]) =>
    el(`<div class="arup-step-symbol">${n} ${icon}</div><div class="disp">${label}</div>`,
      { u: 0, v: 0.4, w: P(8, 6.8), z: 31, cls: 'arup-step' })) : STEPS.map(([n, s, ic], i) => el(
    `<div class="${P('col', 'lbl')}" style="${P('align-items:center;text-align:center;', '')}gap:${P(12, 16)}px;white-space:normal;width:${cw * 100 - 40}px">` +
    `<span class="lbl" style="gap:10px"><span class="num" style="font-size:26px;color:${COL.gold}">${n}</span>${ic}</span>` +
    `<span class="ui" style="font-size:${P(20, 27)}px;line-height:1.3">${s}</span></div>`,
    { u: P(-4.65 + i * 3.1, 0), v: P(0.2, 2.6 - i * 1.5), cls: 'chip s-ice step-card', z: 31, style: `height:${chh * 100}px;display:flex;align-items:center;justify-content:center`, props: { warn: 0 },
      fn: (tt, st, nn) => { nn.style.borderColor = st.warn > 0.5 ? COL.red : COL.ice; } }));
  const stepT = el(`<span class="hd" style="font-size:${P(16, 22)}px">The four steps of the trick</span>`, { u: 0, v: K.rtl ? P(2.3, 3.1) : P(2.0, 4.3), z: 31 });
  W(S('idea7')); t = go(0.5); [...aiV, aiArrow, aiFake, aiLab, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(stepT, t + 0.2, 0.4);
  ['idea8', 'idea9', 'idea10', 'idea11'].forEach((id, i) => { W(S(id) + 0.1); if (K.rtl && i) fadeOut(stepIt[i - 1], now - 0.2, 0.2); fadeIn(stepIt[i], go(0.45), 0.45, { shift: [0, 0.15] }); });
  // warning signs
  const signs = ['Urgent', 'Secret', 'New account', 'Skip the rules'];
  const signIt = signs.map((s, i) => el(s, { u: K.rtl ? 0 : P(-4.65 + i * 3.1, (i % 2 ? 1.8 : -1.8)), v: K.rtl ? 0.2 : P(-1.65, i < 2 ? -4.0 : -4.9), cls: 'chip small f-red hd', z: 32, style: `font-size:${P(15, 22)}px` }));
  W(S('idea12')); go(0);
  signIt.forEach((x, i) => { const tt = S('idea12') + dur('idea12') * (0.3 + i * 0.17); if (K.rtl) fadeOut(i ? signIt[i - 1] : stepIt[3], tt - 0.2, 0.2);
    fadeIn(x, tt, 0.35, { scale: 1.5 });
    if (!K.rtl) to(stepIt[i], tt, 0.2, { warn: 1 }); });
  // the defence
  const def1 = el(`<div class="lbl" style="gap:22px">${svgPhone(P(84, 70))}<div class="col" style="white-space:normal;width:${P(580, 560)}px">` +
    `<span class="hd" style="font-size:${P(16, 22)}px;color:${COL.green}">The defence</span>` +
    `<span class="disp" style="font-size:${P(30, 36)}px;line-height:1.25">Check the request another way, on a number you already know.</span></div></div>`,
    { u: 0, v: P(0.7, 1.4), z: 31 });
  const def2 = el(`<span class="lbl ui" style="font-size:${P(21, 27)}px;white-space:normal;width:${P(640, 660)}px">${check(COL.green)}Follow the payment rules, even when the boss asks you not to.</span>`,
    { u: 0, v: P(-1.5, -2.2), cls: 'chip s-green', z: 31 });
  W(S('idea13') - 0.2); t = go(0.5); [stepT, ...stepIt, ...signIt].forEach(x => fadeOut(x, t, 0.4)); fadeIn(def1, t + 0.3, 0.5, { shift: [0, 0.15] });
  W(S('idea14')); fadeIn(def2, go(0.5), 0.5, { shift: [0, 0.15] });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt([kick2, def1, def2], t);
  const tl = tile(1, '', { w: P(3.4, 3.6), h: P(2.2, 2.3), u: 0, v: P(1.9, 3.2), z: 30, o: 0 });
  const l1 = el('A face on a screen can be fake.', { u: 0, v: P(0.1, 0.7), cls: 'disp', z: 30, style: `font-size:${P(31, 22)}px` });
  const l2 = el('A voice can be fake too.', { u: 0, v: P(-0.8, -0.2), cls: 'disp', z: 30, style: `font-size:${P(31, 22)}px` });
  const dc = dur('close1');
  W(S('close1') + dc * 0.3); t = go(0.5); fadeIn(tl, t, 0.5, { scale: 0.9 }); fadeIn(l1, t, 0.5, { shift: [0, 0.12] });
  const tt0 = now;
  W(S('close1') + dc * 0.68); fadeIn(l2, go(0.5), 0.5, { shift: [0, 0.12] });
  talk(tl, tt0, now, 0);
  glitch(tl, go(0.9), 0.9);
  const row = el(`<div class="lbl" style="gap:22px">${svgPhone(P(90, 72))}<div class="disp" style="font-size:${P(30, 22)}px;line-height:1.25;white-space:normal;width:${P(560, 520)}px">Money asked for?<br>Check on a number you know.</div></div>`,
    { u: 0, v: P(-2.3, -2.1), z: 30 });
  W(S('close2') + 0.1); fadeIn(row, go(0.5), 0.5, { shift: [0, 0.15] });
  const dc3c = dur('close3');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(1.0, 1.1) - j * P(1.0, 1.1), cls: 'disp', z: 30, style: `font-size:${P(41, 32)}px;color:${c}` }));
  W(S('close3') - 0.2); t = go(0.4); [tl, l1, l2, row].forEach(x => fadeOut(x, t, 0.4, { shift: [0, 0.3] }));
  words.forEach((w, j) => { W(j ? S('close3') + dc3c * j / 3 - 0.1 : now); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(S('close3') + dc3c - 0.1);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span>` +
    `<div class="disp" style="font-size:${P(34, 24)}px">The Meeting Where Everyone Was Fake</div>` +
    `<div style="font-size:${P(14, 13)}px;color:${COL.muted}">Sources: police briefing reported by Hong Kong Free Press, 5 February 2024; Arup's statement, May 2024</div>` +
    (K.rtl ? '' : `<i class="em" style="font-size:${P(13, 12)}px">The calls and messages are rebuilt. The phone call to head office is imagined: it shows what you can do.</i>`) + `</div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); words.forEach(w => fadeOut(w, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
  X.floorText(tracked);   // Arabic phone: only the truly tiny texts are raised
}
