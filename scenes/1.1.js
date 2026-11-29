// 1.1 "The New Bank Account": UC San Diego, 2018 (facts: lessons/1.1/facts.md, US Department of Justice, 1 August 2019).
// Browser version of lessons/1.1/scene.py, plus the one-minute concept part "The idea behind it".
import { arDate, reflex } from '../arabic.js';
import { kit, trackItems } from '../kit.js';

export default function (K) {
  const tracked = trackItems(K);
  const { S, E, dur, P, VW, VH, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, arc, coin, region, swingArc, follow, arcPath,
    tile, talk, glitch, cover, dip, art } = K;
  const X = kit(K), { W, go, fmt, hud, label, mlab, dateCard, backdrop, svgEnv, svgPhone, svgMon, svgBld, check, cross } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  const SD = merc(-117.16, 32.72), TX = merc(-97.68, 30.51), MN = merc(-93.27, 44.98), KE = merc(36.82, -1.29), PA = merc(-77.2, 40.9);
  const TOTAL = 749158, NPAY = 28;
  const V_STAGE = [SD, 3.55], V_SD = [merc(-115.6, 34.4), P(30, 22)], V_USA = [merc(-106.5, 38.6), P(56, 35)];
  const V_TX = [merc(-99, 31.8), P(26, 17)], V_MN = [merc(-94.5, 44.4), P(26, 17)], V_KE = [merc(34.5, 1.2), P(34, 23)];
  const V_WIDE = [merc(-41, 22), P(195, 176)], V_EAST = [merc(P(-85.5, -84.2), 43.2), P(32, 25)], FOLLOW_W = P(52, 33);
  let t;

  // faint names on the map
  for (const [s, lon, lat] of [['Pacific Ocean', -137, 27], ['United States', -99, 39.5], ['Atlantic Ocean', -42, 30], ['Africa', 17, 14], ['Indian Ocean', 62, -8]])
    el(s, { world: merc(lon, lat), cls: 'hd', z: 3, o: 0.42, style: `font-size:13px;letter-spacing:.4em;color:${COL.muted};font-weight:400` });
  const reg = { california: region('california', COL.teal), texas: region('texas', COL.teal), minnesota: region('minnesota', COL.gold),
    pennsylvania: region('pennsylvania', COL.gold), kenya: region('kenya', COL.red) };

  // =====================================================================  1. THE NUMBER
  cam(0, 0, ...V_STAGE);
  let back = backdrop(); set(back, 0, { o: 1 });
  const NUM_V = P(0.7, 1.3), d1 = dur('open1');
  const num = el('', { u: 0, v: NUM_V, z: 30, cls: 'num', style: `font-size:${K.rtl ? P(84, 47) : P(110, 66)}px;color:${COL.gold}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('open1')) / (d1 - 0.2))); n.textContent = fmt(TOTAL * (1 - Math.pow(1 - a, 4))); } });
  set(num, S('open1') - 0.15, { o: 1 });
  const cap = el('<i class="em">stolen from one university, in five weeks</i>', { u: 0, v: NUM_V - P(1.75, 1.3), z: 30, style: `font-size:${P(25, 19)}px` });
  fadeIn(cap, S('open2') + 0.5, 0.8, { shift: [0, 0.15] });
  const env = el(svgEnv(P(170, 140)), { u: 0, v: P(-1.0, -1.6), z: 30 });
  const one = el('<i class="em" style="color:#eef2f7">One email was enough.</i>', { u: 0, v: P(-2.55, -3.2), z: 30, style: `font-size:${P(28, 22)}px` });
  W(S('open3')); t = go(0.9);
    to(num, t, 0.9, { s: K.rtl && K.portrait ? 1 : 0.5, v: NUM_V + P(1.75, 2.6), o: 0.6 }); to(cap, t, 0.9, { s: K.rtl && K.portrait ? 1 : 0.5, v: NUM_V - P(1.75, 1.3) * 0.5 + P(1.75, 2.6), o: 0.6 });
  W(S('open3') + 2.1); fadeIn(env, go(0.5), 0.5, { scale: 0.5 });
  fadeIn(one, go(0.5), 0.5, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(52, 34)}px">The New Bank Account</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 32 });
  W(S('open4') - 0.35); t = go(0.35); [num, cap, env, one].forEach(x => fadeOut(x, t, 0.35));
  fadeIn(tc, go(1.75), 1.2, { shift: [0, -0.1] });

  // =====================================================================  2. A NORMAL SUMMER
  const sdPin = pin(SD, COL.teal);
  W(S('place1') - 0.9); fadeOut(tc, go(0.4), 0.4);
  t = go(0.4); fadeOut(back, t, 0.4); fadeIn(sdPin, t, 0.4);
  t = go(2.2); cam(t, 2.2, ...V_SD);
  const st1 = hud(`<div class="col"><span class="hd" style="font-size:${P(22, 18)}px">San Diego, California</span><span class="hd" style="font-size:${P(16, 13)}px;color:${COL.gold}">Summer 2018</span></div>`);
  t = go(0.9); fadeIn(st1, t, 0.9, { shift: [0.2, 0] }); to(reg.california, t, 0.9, { o: 0.8, f: 0.07 });
  const labSD = label(SD, `<span class="lbl">${svgBld()}${mlab(P('University of California, San Diego', 'University of California,<br>San Diego'), P(16, 15))}</span>`, P('UP', 'RIGHT'), 's-teal');
  W(S('place2') + 0.2); fadeIn(labSD, go(0.6), 0.6, { shift: P([0, 0.15], [0.15, 0]) });
  W(S('place3') - 0.5); fadeOut(st1, go(0.3), 0.3);
  t = go(1.8); cam(t, 1.8, ...V_USA);
  const txPin = pin(TX, COL.teal);
  const labTX = label(TX, mlab('Dell', 18), P('DR', 'DOWN'), 's-teal');
  const road = arc(TX, SD, { angle: -0.55, color: COL.teal, width: 3.2 });
  const toTX = arc(SD, TX, { angle: 0.55, color: COL.teal, width: 0, glow: false });
  W(S('place3') + 2.4); t = go(0.6); [txPin, labTX].forEach(x => fadeIn(x, t, 0.6)); to(reg.texas, t, 0.6, { o: 0.7, f: 0.07 });
  t = go(0.8); set(road, t, { o: 0.85 }); to(road, t, 0.8, { p: 1 });
  // computers come one way
  const rt1 = Math.max(1.5, S('place4') - X.now - 0.2), tPc = go(rt1), L1 = rt1 / (1 + 4 * 0.35);
  for (let i = 0; i < 5; i++) {
    const pc = el(svgMon(30, COL.ink), { world: SD, z: 13, props: { q: 0 } });
    const path = road.pts;
    pc.fn = (tt, st) => { const f = st.q * (path.length - 1), i0 = Math.floor(f), a = f - i0, p0 = path[i0], p1 = path[Math.min(i0 + 1, path.length - 1)]; pc.world = [p0[0] + (p1[0] - p0[0]) * a, p0[1] + (p1[1] - p0[1]) * a]; };
    set(pc, tPc + i * 0.35 * L1, { o: 1 }); to(pc, tPc + i * 0.35 * L1, L1, { q: 1 }); set(pc, tPc + i * 0.35 * L1 + L1, { o: 0 });
  }
  // money goes the other
  const tC0 = Math.max(X.now, S('place4') + 2.6), rtC = Math.max(2.0, E('place4') - tC0 - 0.3), LC = rtC / (1 + 4 * 0.35);
  for (let i = 0; i < 5; i++) { const c = coin(toTX); set(c, 0, { o: 1 }); to(c, tC0 + i * 0.35 * LC, LC, { q: 1 }); }
  W(tC0 + rtC);

  // =====================================================================  3. THE EMAIL (into the office)
  const day = hud(`<div class="col"><span class="hd" style="font-size:${P(15, 13)}px;color:${COL.gold}">Monday</span><span class="hd" style="font-size:${P(22, 18)}px">23 July 2018</span></div>`);
  W(S('mail1') + 0.1); fadeIn(day, go(0.5), 0.5, { shift: [0.2, 0] });
  const off = X.office(1);
  W(S('mail1') + 1.5); t = go(2.0);
  cam(t, 2.0, ...V_STAGE); fadeOut(day, t, 0.3);
  [sdPin, labSD, txPin, labTX, road].forEach(x => fadeOut(x, t, 0.8)); to(reg.california, t, 0.8, { o: 0, f: 0 }); to(reg.texas, t, 0.8, { o: 0, f: 0 });
  set(off, t, { o: 0, s: 0.05 }); to(off, t, 2.0, { o: 1, s: 1 });
  const day2 = el(`<div class="col"><span class="hd" style="font-size:12px;color:${COL.gold}">Monday</span><span class="hd" style="font-size:17px">23 July 2018</span></div>`,
    { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip', z: 16 });
  fadeIn(day2, go(0.3), 0.3);
  const WIN = P([3.55, 0.2], [0.0, -2.1]), WIN_W = P(6.3, 7.2);
  const LINES = ['Hello,', 'We have a new bank account.', 'From now on, please send', 'our payments there:', 'Thank you.'];
  const mailOpts = { name: 'Dell Accounts', sub: 'Our new bank account', lines: LINES, acct: 'A bank in Minnesota', u: WIN[0], v: WIN[1], w: WIN_W };
  const M1 = X.mail(mailOpts);
  const ev = el(svgEnv(70), { u: X.SCREEN[0], v: X.SCREEN[1], z: 18 });
  W(Math.max(X.now, E('mail1') - 0.6)); t = go(0.6); fadeIn(ev, t, 0.6, { scale: 0.4 }); off.pose(t + 0.3, 2);
  t = go(0.7); to(ev, t, 0.7, { u: WIN[0], v: WIN[1], s: 1.6 });
  t = go(0.45); fadeOut(ev, t, 0.45, { scale: 4 }); fadeIn(M1, t, 0.45, { scale: 0.92 });
  W(S('mail2') + 0.1); to(M1, go(0.5), 0.5, { head: 1 });
  to(M1, go(0.5), 0.5, { hl: 1 });
  W(E('mail2') - 0.9); t = go(0.5); to(M1, t, 0.5, { hl: 0, sub: 1 });
  // the email is read aloud while it types itself
  const d3 = dur('mail3'), shares = [0.09, 0.27, 0.24, 0.18, 0.10], gaps = 0.12 * d3 / 4;
  let tcur = S('mail3');
  LINES.forEach((_, i) => {
    const rt = Math.max(0.3, shares[i] * d3 * 0.88);
    W(tcur); t = go(rt); set(M1, t, { ['l' + i]: 1, ['y' + i]: 0 }); to(M1, t, rt, { ['y' + i]: 1 }, 'linear');
    tcur += shares[i] * d3 + (i < 4 ? gaps : 0);
    if (i === 3) to(M1, go(0.4), 0.4, { acct: 1 });
  });
  to(M1, go(0.3), 0.3, { note: 1 });
  const trust = el('It is from Dell.<br>We know them.', { u: X.HEAD[0] + P(-0.43, 0.43), v: X.HEAD[1] + P(0.85, 0.3), anchor: P('bl', 'br'),
    cls: 'bub paper' + P('', ' r'), z: 16, style: `border-color:#15803d;background:#f0fdf4;font-size:${P(17, 16)}px` });
  W(S('mail4') + 1.0); t = go(0.5); fadeIn(trust, t, 0.5, { scale: 0.8 }); off.pose(t + 0.25, 1);

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 25);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 30, style: `font-size:${P(47, 31)}px` });
  const qs = el('Stop', { u: 0, v: P(0.5, 0.6) + P(0.95, 0.75), cls: 'chip f-red hd', z: 30, style: `font-size:${P(19, 16)}px;border-radius:8px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(0.5, 0.6) - P(1.15, 0.95), z: 30, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.8 }); off.pose(t + 0.25, 3);
  fadeIn(qs, go(0.3), 0.3, { scale: 1.6 });
  W(S('turn') + 2.4); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. FIVE WEEKS
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, ring].forEach(x => fadeOut(x, t, 0.45)); off.pose(t + 0.2, 1);
  const form = el(`<span class="hd" style="font-size:12px;color:#6b7785;font-weight:400">Where we send Dell's money</span>` +
    `<div class="r f-old">Dell's bank account<i class="strike" style="position:absolute;left:0;top:50%;height:4px;background:${COL.red};width:0"></i></div>` +
    `<div class="r f-new" style="color:#b7791f">The new account <span class="lbl" style="gap:6px;font-size:15px;color:#15803d">${check('#15803d', 18)}saved</span></div>`,
    { u: WIN[0], v: WIN[1] - P(1.2, 1.3), w: WIN_W - 0.7, cls: 'form', z: 17, props: { strike: 0, fnew: 0 },
      fn: (tt, st, n) => { n.querySelector('.strike').style.width = st.strike * 100 + '%'; n.querySelector('.f-new').style.opacity = st.fnew; } });
  W(S('act1') + 2.3); if (K.rtl) fadeOut(M1, X.now, 0.25);
  fadeIn(form, go(0.5), 0.5, { shift: [0, 0.2] });
  W(S('act1') + 4.9); to(form, go(0.35), 0.35, { strike: 1 });
  to(form, go(0.45), 0.45, { fnew: 1 });
  // out of the office: the money road swings away from Dell
  const sdP2 = pin(SD, COL.teal), txP2 = pin(TX, COL.teal);
  W(Math.max(X.now + 0.5, E('act1') - 0.2)); t = go(1.9);
  cam(t, 1.9, ...V_USA); [M1, trust, form, day2].forEach(x => fadeOut(x, t, 0.8)); to(off, t, 1.1, { o: 0, s: 0.05 }, 'in');
  fadeIn(sdP2, t, 1.9); fadeIn(txP2, t, 1.9);
  const labU = label(SD, mlab('The university', 16), K.rtl && K.portrait ? 'UP' : P('DL', 'DOWN'), 's-teal'), labD = label(TX, mlab('Dell', 16), K.rtl && K.portrait ? 'DOWN' : P('DR', 'DOWN'), 's-teal');
  const swing = swingArc(SD, TX, MN, { color0: COL.teal, color1: COL.gold });
  t = go(0.3); fadeIn(labU, t, 0.3); fadeIn(labD, t, 0.3); set(swing, t, { o: 1 });
  const mnPin = pin(MN, COL.gold), labMN = label(MN, `<span class="hd" style="font-size:13px;color:${COL.gold}">The new account</span>`, 'LEFT', 's-gold');
  t = go(1.0); to(swing, t, 1.0, { m: 1 }); fadeIn(mnPin, t, 1.0); to(txP2, t, 1.0, { o: 0.4 });
  t = go(0.4); fadeIn(labMN, t, 0.4); to(reg.minnesota, t, 0.4, { o: 0.8, f: 0.08 });
  // twenty-eight payments
  const mPath = arc(SD, MN, { angle: -0.7, width: 0, glow: false });
  const tA0 = S('act2') + 1.7, tA1 = E('act2') + 0.25, tB0 = S('act3') + 0.2, tB1 = E('act3') + 0.35;
  const FL = 0.11, launch = Array.from({ length: NPAY }, (_, i) => i * (1 - FL) / (NPAY - 1)), uA = launch[2] + FL + 0.01;
  const uAt = tt => (tt < tA0 ? 0 : tt < tA1 ? uA * (tt - tA0) / (tA1 - tA0) : tt < tB0 ? uA : tt < tB1 ? uA + (1 - uA) * (tt - tB0) / (tB1 - tB0) : 1);
  const tOfU = u => (u <= uA ? tA0 + u / uA * (tA1 - tA0) : tB0 + (u - uA) / (1 - uA) * (tB1 - tB0));
  launch.forEach(li => { const c = coin(mPath); set(c, 0, { o: 1 }); const a = tOfU(li), b = tOfU(li + FL); to(c, a, b - a, { q: 1 }, 'smooth'); });
  const arrived = tt => launch.filter(li => uAt(tt) >= li + FL - 1e-6).length;
  const frac = tt => Math.max(0, Math.min(1, (uAt(tt) - FL) / (1 - FL)));
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dstr = d => K.rtl ? arDate(d) : `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} 2018`;
  const dateH = hud(`<span class="hd dd" style="font-size:${P(22, 19)}px"></span>`, 'UL', {
    fn: (tt, st, n) => { const d = new Date(Date.UTC(2018, 7, 8) + Math.round(35 * Math.min(1, uAt(tt))) * 864e5); n.querySelector('.dd').textContent = dstr(d); } });
  const cnt = hud(`<div class="lbl" style="gap:40px;align-items:flex-start"><div class="col"><span class="hd" style="font-size:11px;color:${COL.muted}">payments</span><span class="num n1" style="font-size:${P(34, 30)}px">0</span></div>` +
    `<div class="col"><span class="hd" style="font-size:11px;color:${COL.muted}">sent</span><span class="num n2" style="font-size:${P(34, 30)}px;color:${COL.gold}">$0</span></div></div>`,
    K.rtl ? 'UL' : P('UL', 'DL'), { dy: P(1.05, K.rtl ? 1.7 : 0), fn: (tt, st, n) => { n.querySelector('.n1').textContent = arrived(tt); n.querySelector('.n2').textContent = fmt(TOTAL * frac(tt)); } });
  // the bank screen: every payment that leaves for "the new account" (the map stays behind, dimmed)
  const pdim = cover(1, 24);
  const bk = X.bank({ title: 'University bank · Payments to Dell', cols: ['Date', 'To'], show: P(5, 6),
    rows: launch.map(li => [dstr(new Date(Date.UTC(2018, 7, 8) + Math.round(35 * Math.min(1, li + FL)) * 864e5)), 'The new account']),
    u: P(-3.0, 0), v: P(-0.55, -1.9), w: P(7.0, 7.4), z: 30,
    top: k => `<span class="num" style="font-size:44px;color:#b45309">${k}</span><span class="hd" style="font-size:13px;color:#6b7785;line-height:1.4">${K.rtl ? `الدفعات المرسلة<br>نحو ${fmt(TOTAL * k / NPAY)} حتى الآن` : `payments sent<br>about ${fmt(TOTAL * k / NPAY)} so far`}</span>` });
  { const f0 = bk.fn; bk.fn = (tt, st) => f0(tt, { ...st, n: arrived(tt) }); }
  W(S('act2') + 0.2); t = go(0.5); fadeIn(dateH, t, 0.5); to(pdim, t, 0.5, { o: 0.35 }); fadeIn(bk, t, 0.5, { shift: [0, 0.2] });
  W(tB1);
  const veil = cover(1, 44);
  const big = el(fmt(TOTAL), { u: 0, v: P(0.4, 0.6), cls: 'num', z: 45, style: `font-size:${K.rtl ? P(78, 46) : P(89, 58)}px;color:${COL.gold}` });
  W(S('act4') - 0.1); t = go(0.6); to(veil, t, 0.6, { o: 0.72 }); fadeIn(big, t, 0.6, { scale: 0.6 });

  // =====================================================================  6. THE TRUTH
  W(S('rev1') - 0.5); t = go(0.4); [veil, big, dateH, bk, pdim].forEach(x => fadeOut(x, t, 0.4));
  const ghost = arc(SD, TX, { angle: 0.55, color: COL.muted, width: 2.5, glow: false, dash: true });
  t = go(1.3); cam(t, 1.3, ...V_TX); set(ghost, t, { p: 1 }); to(ghost, t, 1.3, { o: 0.7 });
  const none = label(TX, '<i class="em" style="font-size:15px">No money came</i>', P('UL', 'UP'));
  fadeIn(none, go(0.4), 0.4);
  W(S('rev2') - 0.2); fadeOut(none, go(0.25), 0.25);
  t = go(1.5); cam(t, 1.5, ...V_MN);
  const labBad = label(MN, `<span class="hd" style="font-size:14px;color:${COL.red}">A thief's account</span>`, 'LEFT', 's-red');
  const badPin = pin(MN, COL.red);
  W(S('rev2') + dur('rev2') * 0.72); t = go(0.8);
  fadeOut(labMN, t, 0.4); fadeOut(mnPin, t, 0.4); fadeIn(labBad, t, 0.8, { scale: 1.2 }); fadeIn(badPin, t, 0.8);
  to(swing, t, 0.8, { red: 1 }); to(reg.minnesota, t, 0.8, { o: 0 }); const regMN2 = region('minnesota', COL.red); to(regMN2, t, 0.8, { o: 0.9, f: 0.12 });
  // he empties it at once
  W(S('rev3') + 0.9);
  for (let w = 0; w < 2; w++) {
    t = go(1.1);
    for (let j = 0; j < 8; j++) {
      const ang = 0.2 + j * 2 * Math.PI / 8, c = el(`<i style="display:block;width:16px;height:16px;border-radius:50%;background:${COL.gold};box-shadow:0 0 0 8px rgba(251,191,36,.22)"></i>`, { world: MN, z: 13 });
      set(c, t, { o: 1 }); to(c, t, 1.1, { du: Math.cos(ang) * 1.45, dv: Math.sin(ang) * 1.45, o: 0 }, 'out');
    }
  }
  // follow the email back
  W(S('rev4') - 0.1); t = go(1.8); cam(t, 1.8, SD, FOLLOW_W);
  const mailIc = el(svgEnv(40), { world: SD, z: 13, props: { du: 0.1, dv: 0.55 } });
  fadeIn(mailIc, go(0.4), 0.4, { scale: 0.5 });
  W(S('rev4') + 3.4);
  const back1 = arc(SD, KE, { angle: -0.42, color: COL.ink, width: 3.5 });
  t = go(Math.max(0.6, S('rev6') + 1.5 - X.now)); set(back1, t, { o: 1 }); to(back1, t, X.now - t, { p: 1 });
  follow(back1.pts, t, X.now, FOLLOW_W);
  const kePin = pin(KE, COL.red), labKE = label(KE, `<span class="hd" style="font-size:19px;color:${COL.red}">Kenya</span>`, P('RIGHT', 'LEFT'), 's-red');
  t = go(1.2); fadeIn(kePin, t, 0.6); fadeIn(labKE, t, 0.6); cam(t, 1.2, ...V_KE); to(reg.kenya, t, 1.2, { o: 0.9, f: 0.12 });
  const sent = label(KE, '<i class="em" style="font-size:15px;color:#eef2f7">The email was sent from here</i>', P('DL', 'DOWN'));
  W(S('rev6') + 4.4); fadeIn(sent, go(0.5), 0.5, { shift: [0, 0.1] });

  // =====================================================================  7. HOW IT ENDED
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_USA);
  hideAt([sent, mailIc, ghost, back1, kePin, labKE, reg.kenya], t);
  const tot = hud(`<span class="lbl" style="gap:22px"><span class="num" style="font-size:${P(22, 19)}px">28 payments</span><span class="num" style="font-size:${P(22, 19)}px;color:${COL.gold}">${fmt(TOTAL)}</span></span>`, K.rtl ? 'UR' : P('UR', 'DL'));
  set(tot, t, { o: 1 });
  const mid = mPath.pts[Math.round(mPath.pts.length * 0.22)];
  const bar = el(cross(COL.red, 34), { world: mid, z: 13 });
  const stopL = label(mid, `<span class="hd" style="font-size:13px">Payments stopped</span>`, 'UP');
  W(S('end1') + 2.9); t = go(0.5); fadeIn(bar, t, 0.5, { scale: 1.6 }); fadeIn(stopL, t, 0.5); to(swing, t, 0.5, { o: 0.5 });
  W(S('end1') + 5.2); t = go(0.9); to(tot, t, 0.45, { s: 1.12 }); to(tot, t + 0.45, 0.45, { s: 1 });
  const iceRing = el(`<i style="display:block;width:44px;height:44px;border-radius:50%;border:5px solid ${COL.ice}"></i>`, { world: MN, z: 13 });
  const labIce = label(MN, `<span class="hd" style="font-size:13px;color:${COL.ice}">Accounts frozen</span>`, 'LEFT', 's-ice');
  // the bank (picture): the thief's accounts are frozen
  const bankPic = X.scenePic('scenes/bank.png', { z: 20 });
  const frozen = el('Accounts frozen', { u: 0, v: P(-0.2, -1.0), cls: 'stamp', r: -6, z: 30, style: `border-color:${COL.ice};color:${COL.ice};font-size:${P(30, 34)}px` });
  W(S('end2') + 0.1); t = go(0.5); fadeIn(bankPic, t, 0.5, { scale: 1.06 }); fadeIn(frozen, t + 0.4, 0.35, { scale: 1.8 });
  fadeOut(labBad, t, 0.3); fadeIn(labIce, t, 0.6); fadeIn(iceRing, t, 0.6, { scale: 0.5 });
  W(S('end2') + 2.4); t = go(0.3); [tot, stopL, labU, labD, labIce, bankPic, frozen].forEach(x => fadeOut(x, t, 0.3));
  t = go(1.6); cam(t, 1.6, ...V_WIDE);
  const dc1 = dateCard('22 September 2018', 'He runs away to Kenya');
  fadeIn(dc1, go(0.3), 0.3);
  const run = arc(MN, KE, { angle: -0.5, color: COL.red, width: 3 });
  t = go(Math.max(1.6, E('end2') + 0.3 - X.now)); set(run, t, { o: 1 }); to(run, t, X.now - t, { p: 1 });
  set(kePin, t, { o: 1 });
  go(0.2);
  const stA = el('Arrested', { world: KE, z: 30, cls: 'stamp', r: -7, clamp: true, props: { du: P(-0.4, -1.5), dv: 1.25 } });
  const dc2 = dateCard('7 May 2019', 'The police arrest him in Kenya');
  W(S('end3') + 1.0); t = go(0.35); fadeOut(dc1, t, 0.35); fadeIn(dc2, t, 0.35); fadeIn(stA, t, 0.35, { scale: 1.8 });
  const dc3 = dateCard('23 May 2019', 'He is flown back to America');
  const tFly = S('end3') + dur('end3') * 0.4, tJudge = S('end3') + dur('end3') * 0.74;
  W(tFly); t = go(0.3); fadeOut(dc2, t, 0.3); fadeIn(dc3, t, 0.3);
  const home = arc(KE, SD, { angle: 0.55, color: COL.teal, width: 3 });
  t = go(Math.max(0.6, tJudge - 0.1 - X.now)); set(home, t, { o: 1 }); to(home, t, X.now - t, { p: 1 });
  const stG = el('“I am guilty”', { world: SD, z: 30, cls: 'stamp', r: 6, clamp: true, style: `border-color:${COL.gold};color:${COL.gold}`, props: { du: 2.0, dv: -1.25 } });
  // the courtroom (picture): he tells the judge he is guilty
  const courtPic = X.scenePic('scenes/court.png', { z: 20 });
  const guilty = el('“I am guilty”', { u: 0, v: P(-0.3, -1.0), cls: 'stamp', r: 5, z: 30, style: `border-color:${COL.gold};color:${COL.gold};font-size:${P(30, 34)}px` });
  t = go(0.35); fadeOut(stA, t - 0.2, 0.3); fadeIn(courtPic, t - 0.2, 0.5, { scale: 1.06 }); fadeIn(guilty, t + 0.3, 0.35, { scale: 1.8 });
  W(S('end4') - 0.3); t = go(0.3); [dc3, stA, stG, run, home, courtPic, guilty].forEach(x => fadeOut(x, t, 0.3));
  t = go(1.5); cam(t, 1.5, ...V_EAST);
  const paPin = pin(PA, COL.gold);
  const labPA = label(PA, `<span class="mlab" style="font-size:16px"><small style="color:${COL.gold}">Another university</small>Pennsylvania</span>`, P('DR', 'DOWN'), 's-gold');
  const dc4 = dateCard('January 2018', 'The same trick: six payments');
  const paRoad = arc(PA, MN, { angle: 0.5, color: COL.gold, width: 3.4 });
  W(S('end4') + 1.7); t = go(0.5); [paPin, labPA, dc4].forEach(x => fadeIn(x, t, 0.5)); to(reg.pennsylvania, t, 0.5, { o: 0.8 });
  t = go(0.6); set(paRoad, t, { o: 1 }); to(paRoad, t, 0.6, { p: 1 });
  const rtP = Math.max(1.8, E('end4') - X.now - 0.2), tP = go(rtP), LP = rtP / (1 + 5 * 0.3);
  for (let i = 0; i < 6; i++) { const c = coin(paRoad); set(c, 0, { o: 1 }); to(c, tP + i * 0.3 * LP, LP, { q: 1 }); }

  // =====================================================================  8. THE TRICK (the email again, taken apart)
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.4);
  dip(t, ...V_STAGE);
  hideAt([paPin, labPA, dc4, paRoad, reg.pennsylvania, reg.minnesota, regMN2, swing, sdP2, txP2, badPin, bar, iceRing, mnPin], t);
  back = backdrop(); set(back, t, { o: 1 });
  const M2 = X.mail({ ...mailOpts, u: P(-3.3, 0), v: P(0.15, 1.5), w: P(6.6, 7.3), z: 30 });
  set(M2, t, { o: 1, head: 1, sub: 1, l0: 1, l1: 1, l2: 1, l3: 1, l4: 1, acct: 1, note: 1 });
  M2.node.style.fontSize = '';
  const SIDE = P([3.55, 0.15], [0, -4.2]);
  const line = (s, c, size, it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c}">${s}</div>`;
  const side = rows => el(`<div class="col center" style="gap:12px">${rows}</div>`, { u: SIDE[0], v: SIDE[1], z: 30 });
  const s1a = side(line('One email.', COL.ink, P(46, 37))), s1b = el(line('One small lie inside it.', COL.muted, P(27, 22), true), { u: SIDE[0], v: SIDE[1] - P(0.75, 0.65), z: 30 });
  set(s1a, 0, { dv: 0.3 });
  W(S('trick1') + 0.2); fadeIn(s1a, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('trick1') + 2.0); fadeIn(s1b, go(0.5), 0.5, { shift: [0, 0.12] });
  // pretended: the sender is circled in red
  const mq = s => M2.node.querySelector(s);
  M2.props2 = { red: 0, dim: 0, acr: 0 };
  Object.assign(M2.init, { red: 0, dim: 0, acr: 0, ck1: 0, ck2: 0, cx: 0 });
  mq('.p-name').insertAdjacentHTML('afterend', `<span class="ck1" style="opacity:0">${check(COL.green, 22)}</span>`);
  mq('.p-l2').insertAdjacentHTML('beforeend', ` <span class="ck2" style="opacity:0">${check(COL.green, 20)}</span>`);
  mq('.p-acct').style.position = 'relative';
  mq('.p-acct').insertAdjacentHTML('beforeend', `<span class="cx" style="position:absolute;right:14px;top:12px;opacity:0">${cross(COL.red, 26)}</span>`);
  const baseFn = M2.fn;
  M2.fn = (tt, st, n) => {
    baseFn(tt, st, n);
    const head = mq('.p-head'), ava = mq('.ava');
    head.style.outline = st.red > 0.01 ? `4px solid rgba(248,113,113,${st.red})` : 'none'; head.style.outlineOffset = '8px'; head.style.borderRadius = '10px';
    ava.style.background = st.red > 0.5 ? COL.red : COL.teal; ava.textContent = st.red > 0.5 ? '?' : 'D';
    for (const s of ['.p-name', '.p-sub', '.p-l0', '.p-l1', '.p-l2', '.p-l3', '.p-l4', '.p-note']) mq(s).style.opacity = 1 - 0.78 * st.dim;
    mq('.p-acct').style.boxShadow = st.acr > 0.01 ? `0 0 0 5px rgba(248,113,113,${st.acr})` : 'none';
    mq('.ck1').style.opacity = st.ck1; mq('.ck2').style.opacity = st.ck2; mq('.cx').style.opacity = st.cx;
  };
  const s2 = side(line('It only looked', COL.ink, P(40, 34)) + line('like Dell.', COL.red, P(40, 34)));
  W(S('trick2') + 0.2); t = go(0.5); fadeOut(s1a, t, 0.3); fadeOut(s1b, t, 0.3); to(M2, t, 0.5, { red: 1 });
  fadeIn(s2, go(0.6), 0.6, { shift: [0, 0.12] });
  const s3 = side(line('One thing changed:', COL.muted, P(27, 22), true) + line('where the', COL.red, P(40, 34)) + line('money goes.', COL.red, P(40, 34)));
  W(S('trick3') + 0.2); t = go(0.5); fadeOut(s2, t, 0.3); to(M2, t, 0.5, { red: 0, dim: 1 });
  t = go(0.6); to(M2, t, 0.6, { acr: 1 }); fadeIn(s3, t, 0.6, { shift: [0, 0.12] });
  t = go(0.8); to(M2, t, 0.4, { s: 1.04 }); to(M2, t + 0.4, 0.4, { s: 1 });
  const s4 = side(line('Everything else', COL.ink, P(37, 31)) + line('was real.', COL.green, P(37, 31)));
  const s4c = el(line('Only the bank account was a lie.', COL.red, P(24, 20), true), { u: SIDE[0], v: SIDE[1] - P(1.15, 1.0), z: 30 });
  const d4t = dur('trick4');
  W(S('trick4') - 0.25); fadeOut(s3, go(0.3), 0.3);
  t = go(0.5); to(M2, t, 0.5, { dim: 0, acr: 0.5 }); fadeIn(s4, t, 0.5, { shift: [0, 0.12] });
  W(S('trick4') + d4t * 0.22); to(M2, go(0.35), 0.35, { ck1: 1 });
  W(S('trick4') + d4t * 0.5); to(M2, go(0.35), 0.35, { ck2: 1 });
  W(S('trick4') + d4t * 0.72); t = go(0.4); to(M2, t, 0.4, { cx: 1, acr: 1 }); fadeIn(s4c, t, 0.4, { shift: [0, 0.12] });

  // =====================================================================  9. ONE PHONE CALL (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_USA);
  hideAt([back, M2, s4, s4c], t);
  const sdP3 = pin(SD, COL.teal), txP3 = pin(TX, COL.teal), mnP3 = pin(MN, COL.red);
  const swing2 = swingArc(SD, TX, MN, { color0: COL.teal, color1: COL.red }); set(swing2, 0, { m: 1 });
  const labU3 = label(SD, mlab('The university', 16), K.rtl && K.portrait ? 'UP' : P('DL', 'DOWN'), 's-teal'), labD3 = label(TX, mlab('Dell', 16), K.rtl && K.portrait ? 'DOWN' : P('DR', 'DOWN'), 's-teal');
  const regMN3 = region('minnesota', COL.red);
  [sdP3, txP3, mnP3, swing2, labU3, labD3].forEach(x => set(x, t, { o: 1 })); set(regMN3, t, { o: 0.9, f: 0.12 });
  const imag = P(hud(`<span class="hd" style="font-size:15px">Imagine</span>`, 'UR', { cls: 'chip small f-green' }),
    el('Imagine', { u: 0, v: VH / 2 - (K.rtl ? 2.4 : 0.75), cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' }));
  W(S('back1') + 0.2); fadeIn(imag, go(0.4), 0.4, { scale: 1.4 });
  // rewind: the date runs back, the payments return
  const tR = S('back1') + 1.0;
  const dateB = hud(`<span class="hd dd" style="font-size:${P(22, 19)}px"></span>`, 'UL', {
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - tR) / 2.2)); const e = a * a * a * (a * (6 * a - 15) + 10); n.querySelector('.dd').textContent = dstr(new Date(Date.UTC(2018, 8, 12) - Math.round(51 * e) * 864e5)); } });
  set(dateB, t, { o: 1 });
  W(tR + 2.2); t = go(0.8); to(swing2, t, 0.8, { m: 0 }); fadeOut(mnP3, t, 0.8); to(regMN3, t, 0.8, { o: 0, f: 0 });
  // into the office: the same email, a different choice
  const off2 = X.office(3);
  const M3 = X.mail({ ...mailOpts, z: 15 });
  W(S('back2') - 0.3); t = go(1.8);
  cam(t, 1.8, ...V_STAGE); [dateB, imag, labU3, labD3, sdP3, txP3, swing2].forEach(x => fadeOut(x, t, 0.7));
  set(off2, t, { o: 0, s: 0.05 }); to(off2, t, 1.8, { o: 1, s: 1 });
  set(M3, t, { head: 1, sub: 1, l0: 1, l1: 1, l2: 1, l3: 1, l4: 1, acct: 1, note: 1 }); fadeIn(M3, t + 0.6, 1.0);
  const imag2 = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 16, style: 'font-size:14px' });
  fadeIn(imag2, go(0.25), 0.25);
  const ph = el(`<div style="position:relative">${svgPhone(110)}<svg style="position:absolute;left:30px;top:-10px" width="110" height="130" viewBox="0 0 110 130"><g fill="none" stroke="${COL.green}" stroke-width="5" stroke-linecap="round"><path class="w1" d="M50 40 A30 30 0 0 1 50 90"/><path class="w2" d="M62 28 A45 45 0 0 1 62 102"/><path class="w3" d="M74 16 A60 60 0 0 1 74 114"/></g></svg></div>`,
    { u: P(-0.4, X.SCREEN[0] - 3.1), v: P(1.3, X.SCREEN[1] + 0.5), z: 18, props: { wv: 0 },
      fn: (tt, st, n) => { ['.w1', '.w2', '.w3'].forEach((s, i) => { n.querySelector(s).style.opacity = Math.max(0, Math.min(1, st.wv * 3 - i)); }); } });
  W(S('back2') + dur('back2') * 0.66); fadeIn(ph, go(0.4), 0.4, { scale: 0.5 });
  to(ph, go(0.7), 0.7, { wv: 1 }, 'linear');
  const nb = el(`<div class="r nb1" style="background:#fdecec;border:3px solid ${COL.red};border-radius:12px;padding:12px 18px;position:relative">${cross(COL.red, 22)}<span>The number in the email</span><i class="s2" style="position:absolute;left:52px;top:50%;height:4px;background:${COL.red};width:0"></i></div>` +
    `<div class="r nb2" style="background:#eafaf0;border:3px solid ${COL.green};border-radius:12px;padding:12px 18px">${check(COL.green, 24)}<span>The number we already have</span></div>`,
    { u: WIN[0], v: K.rtl ? WIN[1] : WIN[1] - P(2.95, 3.5), w: WIN_W - 0.8, z: 17, cls: 'col', style: 'gap:12px;color:#1f2a37;font:700 19px var(--ui);white-space:normal', props: { n1: 0, s2: 0, n2: 0 },
      fn: (tt, st, n) => { n.querySelector('.nb1').style.opacity = st.n1; n.querySelector('.nb2').style.opacity = st.n2; n.querySelector('.s2').style.width = `calc(${st.s2 * 100}% - 70px)`; } });
  W(S('back3') + 0.2); if (K.rtl) fadeOut(M3, go(0.25), 0.25);
  t = go(0.4); set(nb, t, { o: 1 }); to(nb, t, 0.4, { n1: 1 });
  to(nb, go(0.3), 0.3, { s2: 1 });
  W(S('back3') + dur('back3') * 0.42); to(nb, go(0.4), 0.4, { n2: 1 });
  // the call, seen from above
  W(S('back4') - 1.9); t = go(1.7);
  cam(t, 1.7, ...V_USA); [M3, imag2, ph, nb].forEach(x => fadeOut(x, t, 0.8)); to(off2, t, 1.0, { o: 0, s: 0.05 }, 'in');
  const sdP4 = pin(SD, COL.teal), txP4 = pin(TX, COL.teal);
  fadeIn(sdP4, t, 1.7); fadeIn(txP4, t, 1.7);
  const labU4 = label(SD, mlab('The university', 16), P('DL', 'DOWN'), 's-teal'), labD4 = label(TX, mlab('Dell', 16), P('DR', 'DOWN'), 's-teal');
  const imag3 = P(hud(`<span class="hd" style="font-size:15px">Imagine</span>`, 'UR', { cls: 'chip small f-green' }),
    el('Imagine', { u: 0, v: VH / 2 - 0.75, cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' }));
  const callArc = arc(SD, TX, { angle: 0.55, color: COL.green, width: 4.5 });
  t = X.now; [labU4, labD4, imag3].forEach(x => set(x, t, { o: 1 }));
  t = go(0.5); set(callArc, t, { o: 1 }); to(callArc, t, 0.5, { p: 1 });
  const typing = (it, t0, d, text) => { it.fn = (tt, st, n) => { n.querySelector('.tx').textContent = K.reveal(text, (tt - t0) / d); }; };
  const b1 = el('<span class="tx"></span>', { u: P(-0.35, -0.3), v: P(-0.2, -0.1), cls: 'bub', z: 42, style: `border-color:${COL.green};width:${P(400, 380)}px;min-height:76px;font-size:${P(19, 18)}px` });
  W(S('back4') - 0.1); fadeIn(b1, go(0.3), 0.3, { scale: 0.9 });
  t = go(Math.max(0.8, dur('back4') - 0.4)); typing(b1, t, X.now - t, 'Hello. Did you really change your bank account?');
  const b2 = el('<span class="tx"></span>', { u: P(3.75, 0.6), v: P(-1.3, -1.25), cls: 'bub' + P('', ' r'), z: 42, style: `border-color:${COL.teal};width:${P(240, 260)}px;font-size:${P(21, 19)}px` });
  W(S('back5') - 0.15); t = go(0.3); fadeOut(b1, t, 0.3); fadeIn(b2, t, 0.3, { scale: 0.9 });
  t = go(Math.max(0.5, dur('back5') - 0.3)); typing(b2, t, X.now - t, 'No. We did not.');
  const fake = el(`<div style="position:relative">${svgEnv(52, COL.red)}<span style="position:absolute;left:8px;top:-4px">${cross(COL.red, 40)}</span></div>`, { world: SD, z: 13, props: { du: 0.2, dv: 1.25, xx: 0 },
    fn: (tt, st, n) => { n.querySelector('span').style.opacity = st.xx; } });
  const zero = hud(`<div class="col center"><span class="hd" style="font-size:12px;color:${COL.muted}">stolen</span><span class="num" style="font-size:${P(47, 40)}px;color:${COL.green}">$0</span></div>`, P('DR', 'DL'), { cls: 'chip s-green' });
  W(S('back6') + 0.1); t = go(0.4); fadeOut(b2, t, 0.4); fadeIn(fake, t, 0.4, { scale: 0.6 });
  W(S('back6') + dur('back6') * 0.5); t = go(0.45); to(fake, t, 0.45, { xx: 1 }); fadeIn(zero, t, 0.45, { scale: 0.8 });
  to(fake, go(0.4), 0.4, { o: 0.3 });

  // =====================================================================  10. THE IDEA BEHIND IT (about one minute)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt([sdP4, txP4, labU4, labD4, imag3, callArc, fake, zero], t);
  back = backdrop(); set(back, t, { o: 1 });
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 34)}px">Payment diversion</div>` +
    `<div class="disp" style="font-size:${P(32, 26)}px;color:${COL.gold}">“the fake supplier trick”</div></div>`, { u: 0, v: P(1.6, 3.6), z: 30 });
  const deskPic = X.scenePic('scenes/invoice.png', { z: 21, o: 0 });
  const deskDim = cover(1, 22);
  W(S('idea2')); t = go(0.6); fadeIn(name, t, 0.6, { shift: [0, 0.15] }); to(deskPic, t, 0.8, { o: 1 }); to(deskDim, t, 0.8, { o: 0.72 });
  // the thief pretends to be a company you already pay
  const you = el(`<div class="col center" style="align-items:center;gap:8px">${svgBld(COL.teal).replace('width="22" height="20"', 'width="70" height="64"')}<span class="hd" style="font-size:${P(15, 20)}px">Your office</span></div>`, { u: P(-4.2, -2.4), v: P(-1.0, 0.2), z: 31 });
  const sup = el(`<div class="col center" style="align-items:center;gap:8px">${svgBld(COL.teal).replace('width="22" height="20"', 'width="70" height="64"')}<span class="hd" style="font-size:${P(15, 20)}px">The supplier</span></div>`, { u: P(4.2, 2.4), v: P(-1.0, 0.2), z: 31 });
  const thief = el(`<div class="col center" style="align-items:center;gap:8px"><span class="chip small s-red hd" style="font-size:${P(14, 19)}px;color:${COL.red}">Thief</span><span class="ui" style="font-size:${P(16, 20)}px">“I am the supplier”</span></div>`, { u: 0, v: P(0.15, 2.05), z: 31 });
  W(S('idea3')); t = go(0.6); fadeIn(you, t, 0.5); fadeIn(sup, t + 0.2, 0.5);
  W(S('idea3') + dur('idea3') * 0.4); fadeIn(thief, go(0.5), 0.5, { scale: 0.8 });
  // only the bank account changes: the money arrow bends to the thief
  const flow = el(`<svg class="flow-path" width="${P(820, 560)}" height="${P(170, 420)}" viewBox="0 0 ${P('820 170', '560 420')}"><g fill="none" stroke-width="6" stroke-linecap="round">` +
    P(`<path class="ok" d="M60 120 C 300 120, 520 120, 760 120" stroke="${COL.teal}"/><path class="bad" d="M60 120 C 260 120, 360 30, 410 30" stroke="${COL.red}"/>`,
      `<path class="ok" d="M60 210 C 200 210, 360 210, 500 210" stroke="${COL.teal}"/><path class="bad" d="M60 210 C 160 210, 280 120, 280 40" stroke="${COL.red}"/>`) +
    `</g></svg>`, { u: 0, v: P(-0.6, 0.1), z: 30, props: { bend: 0 },
      fn: (tt, st, n) => { n.querySelector('.ok').style.opacity = 1 - st.bend; n.querySelector('.bad').style.opacity = st.bend; } });
  const lab4 = el(`<span class="ui" style="font-size:${P(18, 22)}px;color:${COL.gold}">Same bills. Same amounts. New bank account.</span>`, { u: 0, v: P(-2.7, -3.0), z: 31 });
  W(S('idea4')); t = go(0.5); fadeIn(flow, t, 0.5);
  W(S('idea4') + dur('idea4') * 0.55); t = go(0.7); to(flow, t, 0.7, { bend: 1 }); fadeIn(lab4, t, 0.5);
  const lab5 = el(`<span class="ui" style="font-size:${P(18, 22)}px;color:${COL.red}">Your real payments go to the thief</span>`, { u: 0, v: P(-2.7, -3.0), z: 31 });
  W(S('idea5')); t = go(0.4); fadeOut(lab4, t, 0.3); fadeIn(lab5, t + 0.2, 0.4);
  // how big: FBI 2024
  const rank = el(`<div class="col center" style="align-items:center;gap:10px"><span class="hd" style="font-size:${P(15, 20)}px">Crimes reported to the FBI in 2024, by money lost</span>` +
    `<span class="num" style="font-size:${P(64, 56)}px;color:${COL.gold}">No. 2</span><i class="em" style="font-size:${P(18, 22)}px">business email compromise: about US$2.77 billion</i></div>`, { u: 0, v: P(-0.9, -0.6), z: 31 });
  W(S('idea6')); t = go(0.5); [you, sup, thief, flow, lab5, deskPic, deskDim].forEach(x => fadeOut(x, t, 0.4)); fadeIn(rank, t + 0.3, 0.6, { scale: 0.8 });
  // three steps
  const STEPS = [
    ['1', 'A message says: our bank details changed', svgEnv(46, COL.ice)],
    ['2', 'Someone updates the details, without checking', `<svg width="44" height="44" viewBox="0 0 44 44"><rect x="6" y="4" width="32" height="36" rx="4" fill="none" stroke="${COL.gold}" stroke-width="4"/><path d="M13 15 H31 M13 23 H31 M13 31 H24" stroke="${COL.gold}" stroke-width="4"/></svg>`],
    ['3', 'Every payment after that goes to the thief, often for weeks', `<svg width="44" height="44" viewBox="0 0 44 44"><path d="M4 22 H34" stroke="${COL.red}" stroke-width="4"/><path d="M28 12 L40 22 L28 32" stroke="${COL.red}" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`],
  ];
  const cw = P(3.9, 7.2), chh = P(2.3, 1.5);
  const stepIt = STEPS.map(([n, s, ic], i) => K.rtl ? el(
    `<div class="step-symbol" data-step="${n}"><b>${n}</b>${ic}</div><div class="step-copy">${s}</div>`,
    { u: 0, v: 0, w: P(8, 6.8), cls: 'arabic-step', z: 31 }) : el(
    `<div class="${P('col', 'lbl')}" style="${P('align-items:center;text-align:center;', '')}gap:${P(12, 16)}px;white-space:normal;width:${cw * 100 - 40}px">` +
    `<span class="lbl" style="gap:10px"><span class="num" style="font-size:26px;color:${COL.gold}">${n}</span>${ic}</span>` +
    `<span class="ui" style="font-size:${P(19, 26)}px;line-height:1.3">${s}</span></div>`,
    { u: P(-4.15 + i * 4.15, 0), v: P(0.0, 2.4 - i * 1.75), cls: 'chip s-ice step-card', z: 31, style: `height:${chh * 100}px;display:flex;align-items:center;justify-content:center`, props: { warn: 0 },
      fn: (tt, st, nn) => { nn.style.borderColor = st.warn > 0.5 ? COL.red : COL.ice; } }));
  const stepT = el(`<span class="hd" style="font-size:${P(16, 22)}px">The three steps of the trick</span>`, { u: 0, v: P(1.9, 4.2), z: 31 });
  W(S('idea7')); t = go(0.5); [rank, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(stepT, t + 0.2, 0.4);
  ['idea8', 'idea9', 'idea10'].forEach((id, i) => {
    W(S(id) + 0.1);
    if (K.rtl && i) fadeOut(stepIt[i - 1], go(0.2), 0.2);
    fadeIn(stepIt[i], go(0.45), 0.45, { shift: [0, 0.15] });
  });
  // the warning sign
  const sign = el(`<span class="lbl" style="gap:12px">${svgEnv(34, COL.red)}Any change of bank details</span>`, { u: 0, v: P(-2.2, -3.6), cls: 'chip f-red hd', z: 32, style: `font-size:${P(17, 22)}px` });
  W(S('idea11') + 0.4); t = go(0.4); fadeIn(sign, t, 0.4, { scale: 1.5 }); to(stepIt[0], t, 0.2, { warn: 1 });
  const looks = el(`<span class="ui" style="font-size:${P(19, 24)}px">Polite. Normal. It looks real.</span>`, { u: 0, v: P(-3.15, -4.6), z: 32 });
  W(S('idea12') + 0.2); fadeIn(looks, go(0.4), 0.4);
  // the defence
  const def1 = el(`<div class="lbl" style="gap:22px">${svgPhone(P(84, 80))}<div class="col" style="white-space:normal;width:${P(600, 560)}px">` +
    `<span class="hd" style="font-size:${P(16, 22)}px;color:${COL.green}">The defence</span>` +
    `<span class="disp" style="font-size:${P(30, 34)}px;line-height:1.25">Call the supplier on a number you already have. Never the one in the message.</span></div></div>`, { u: 0, v: P(0.6, 1.6), z: 31 });
  const def2 = el(`<span class="lbl ui" style="font-size:${P(21, 27)}px;white-space:normal;width:${P(640, 660)}px">${check(COL.green)}A second person checks every change of bank details.</span>`,
    { u: 0, v: P(-1.7, -2.4), cls: 'chip s-green', z: 31 });
  W(S('idea13') - 0.2); t = go(0.5); [stepT, ...(K.rtl ? stepIt.slice(-1) : stepIt), sign, looks].forEach(x => fadeOut(x, t, 0.4)); fadeIn(def1, t + 0.3, 0.5, { shift: [0, 0.15] });
  W(S('idea14')); fadeIn(def2, go(0.5), 0.5, { shift: [0, 0.15] });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t, ...V_STAGE);
  hideAt([kick2, def1, def2], t);
  const qb = el('<i>“My bank account has changed.”</i>', { u: 0, v: P(2.1, 4.3), cls: 'bub', z: 30, style: `border-color:${COL.gold};color:${COL.gold};font-family:var(--disp);font-size:${P(30, 24)}px` });
  const stp = el('Stop', { u: 0, v: P(0.35, 1.3), cls: 'chip f-red hd', z: 30, style: `font-size:${P(30, 26)}px;border-radius:10px` });
  const callRow = el(`<div class="lbl" style="gap:24px">${svgPhone(P(110, 90))}<span class="disp" style="font-size:${P(56, 42)}px">Call first.</span></div>`, { u: 0, v: P(-1.2, -0.6), z: 30 });
  const sub2 = el(`<i style="font-family:var(--disp);font-size:${P(25, 22)}px;color:${COL.green}">On a number you already know.</i>`, { u: 0, v: P(-2.45, -2.1), z: 30 });
  const d2c = dur('close2');
  W(S('close2') + 0.1); fadeIn(qb, go(0.6), 0.6, { shift: [0, 0.15] });
  W(S('close2') + d2c * 0.36); fadeIn(stp, go(0.25), 0.25, { scale: 2.2 });
  W(S('close2') + d2c * 0.5); fadeIn(callRow, go(0.5), 0.5, { shift: [0, 0.15] });
  W(S('close2') + d2c * 0.7); fadeIn(sub2, go(0.5), 0.5, { shift: [0, 0.1] });
  const d3c = dur('close3');
  const clkT0 = S('close3') + d3c * 0.58 + 0.4;
  const clk = el(`<svg width="84" height="84" viewBox="0 0 84 84"><circle cx="42" cy="42" r="36" fill="none" stroke="${COL.gold}" stroke-width="6"/><path d="M42 42 H58" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round"/><path class="hand" d="M42 42 V20" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round"/></svg>`,
    { u: 0, v: P(2.2, 2.6), z: 30, fn: (tt, st, n) => { n.querySelector('.hand').setAttribute('transform', `rotate(${Math.max(0, tt - clkT0) * 220} 42 42)`); } });
  const l1 = el('Money already gone?', { u: 0, v: P(0.9, 1.1), cls: 'disp', z: 30, style: `font-size:${P(30, 26)}px;color:${COL.gold}` });
  const l2 = el('Tell your boss and your bank.', { u: 0, v: P(-0.1, 0.0), cls: 'disp', z: 30, style: `font-size:${P(37, 28)}px` });
  const l3 = el('<i>Right away.</i>', { u: 0, v: P(-1.05, -1.0), z: 30, style: `font-family:var(--disp);font-size:${P(30, 26)}px;color:${COL.green}` });
  W(S('close3') - 0.2); t = go(0.4); [qb, stp, callRow, sub2].forEach(x => fadeOut(x, t, 0.4, { shift: [0, 0.3] }));
  t = go(0.5); fadeIn(clk, t, 0.5, { scale: 0.6 }); fadeIn(l1, t, 0.5, { shift: [0, 0.12] });
  W(S('close3') + d3c * 0.33); fadeIn(l2, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('close3') + d3c * 0.58); fadeIn(l3, go(0.4), 0.4, { shift: [0, 0.12] });
  W(Math.max(X.now + 1.0, E('close3')));
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 28)}px">The New Bank Account</div>` +
    (K.rtl ? `<div class="closing-reflex">${reflex.join(' ')}</div>` : '') +
    `<div style="font-size:${P(15, 13)}px;color:${COL.muted}">Source: United States Department of Justice, 1 August 2019. Concept: FBI Internet Crime Report 2024.</div>` +
    (K.rtl ? '' : `<i class="em" style="font-size:${P(13, 12)}px">The email on screen is rebuilt; its real wording was not published. The phone call at the end is imagined: it shows what you can do.</i>`) + `</div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); [clk, l1, l2, l3].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
  X.floorText(tracked);   // Arabic phone: only the truly tiny texts are raised
}
