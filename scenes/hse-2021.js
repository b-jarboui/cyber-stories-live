// hse-2021 "Eight Quiet Weeks". Form: the long fuse (a calendar). Facts: lessons/hse-2021/facts.md
// (PwC independent post-incident review for the HSE Board, Dec 2021; HSE statements).
import { arDate } from '../arabic.js';
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, cover, dip, region } = K;
  const X = kit(K), { W, go, check, cross, svgMon, svgEnv } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  const IE = merc(-7.6, 53.3);
  cam(0, 0, IE, 3.5);
  let back = cover(1, 2); set(back, 0, { o: 1 });

  // hospitals grid (54 squares); prop red = how many are locked
  const hosp = (u, v, w) => el(`<div class="hg" style="display:grid;grid-template-columns:repeat(9,1fr);gap:6px;width:${w}px"></div>`,
    { u, v, z: 31, props: { red: 0, gold: 0 }, fn: (tt, st, n) => { const g = n.firstChild; const r = Math.round(st.red), y = Math.round(st.gold); const k = r + '|' + y; if (g.dataset.k === k) return; g.dataset.k = k;
      g.innerHTML = Array.from({ length: 54 }, (_, i) => `<i style="display:block;aspect-ratio:1;border-radius:6px;background:${i < r ? COL.red : i < r + y ? COL.gold : '#2a3b57'};font-size:12px"></i>`).join(''); } });

  // =====================================================================  1. EIGHT WEEKS
  const weeks = el(`<div class="lbl" style="gap:10px">${Array.from({ length: 8 }, (_, i) => `<i class="w${i}" style="display:block;width:${P(80, 70)}px;height:${P(80, 70)}px;border-radius:10px;border:3px solid ${COL.gold};background:transparent"></i>`).join('')}</div>`,
    { u: 0, v: P(-0.4, 0), z: 31, props: { k: 0 }, fn: (tt, st, n) => { [...n.querySelectorAll('i')].forEach((b, i) => { b.style.background = i < st.k ? 'rgba(251,191,36,.35)' : 'transparent'; }); } });
  const big = el(line('Eight weeks.', COL.gold, P(80, 60)), { u: 0, v: P(1.6, 2.4), z: 31 });
  W(S('open1') - 0.2); t = go(0.6); fadeIn(big, t, 0.5, { scale: 0.85 }); fadeIn(weeks, t + 0.2, 0.5); to(weeks, t + 0.2, Math.max(1, dur('open1') + 0.8), { k: 8 }, 'linear');
  const hid = el(`<i class="em" style="font-size:${P(24, 24)}px;color:#eef2f7;white-space:normal;display:block;width:${P(900, 700)}px;text-align:center">a criminal group hid inside the computers of Ireland's health service</i>`, { u: 0, v: P(-1.8, -1.8), z: 31 });
  W(S('open2') + 0.3); fadeIn(hid, go(0.6), 0.6);
  const hg1 = hosp(0, P(-0.3, -0.2), P(560, 560));
  W(S('open3') - 0.2); t = go(0.4); [big, weeks, hid].forEach(x => fadeOut(x, t, 0.4)); fadeIn(hg1, t + 0.2, 0.4);
  to(hg1, S('open3') + dur('open3') * 0.4, dur('open3') * 0.6, { red: 54 }, 'linear');
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(54, 40)}px">Eight Quiet Weeks</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); fadeOut(hg1, t, 0.4);
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. AN ORDINARY MARCH (the map, once)
  const iePin = pin(IE, COL.teal);
  W(S('place1') - 0.8); t = go(0.4); fadeOut(tc, t, 0.4);
  t = go(0.4); fadeOut(back, t, 0.4); fadeIn(iePin, t, 0.4);
  t = go(2.0); cam(t, 2.0, merc(-7.0, 53.4), P(14, 9));
  const st1 = X.hud(`<div class="col"><span class="hd" style="font-size:${P(22, 18)}px">Ireland</span><span class="hd" style="font-size:${P(16, 13)}px;color:${COL.gold}">March 2021</span></div>`);
  fadeIn(st1, go(0.6), 0.6, { shift: [0.2, 0] });
  const lab = X.label(IE, `<span class="mlab" style="font-size:16px"><small style="color:${COL.teal}">The health service · HSE</small>about 5 million people · 54 big hospitals</span>`, P('RIGHT', 'DOWN'), 's-teal');
  W(S('place2') + 0.4); fadeIn(lab, go(0.6), 0.6);

  // =====================================================================  3. THE EMAIL (office)
  const off = X.office(1);
  W(S('mail1') - 0.4); t = go(1.6); cam(t, 1.6, IE, 1.2); [iePin, lab, st1].forEach(x => fadeOut(x, t, 0.6)); set(off, t, { o: 0, s: 0.1 }); to(off, t, 1.6, { o: 1, s: 1 });
  back = cover(1, 3); set(back, t + 1.6, { o: 1 });
  const day = el(`<div class="col"><span class="hd" style="font-size:12px;color:${COL.gold}">Tuesday</span><span class="hd" style="font-size:17px">16 March 2021</span></div>`, { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip', z: 16, props: { d: 16 },
    fn: (tt, st, n) => { const d = Math.round(st.d); n.innerHTML = `<div class="col"><span class="hd" style="font-size:12px;color:${COL.gold}">${K.rtl ? new Date(Date.UTC(2021, 2, d)).toLocaleDateString('ar-EG', {weekday: 'long', timeZone: 'UTC'}) : d === 16 ? 'Tuesday' : 'Thursday'}</span><span class="hd" style="font-size:17px">${K.rtl ? arDate(new Date(Date.UTC(2021, 2, d))) : `${d} March 2021`}</span></div>`; } });
  fadeIn(day, X.now, 0.4);
  const WIN = P([3.55, 0.2], [0, -2.2]);
  const mail = X.mail({ name: 'Unknown sender', sub: 'Please see the attached file', lines: ['Hello,', 'Please open the attached file.'], u: WIN[0], v: WIN[1], w: P(6.3, 7.2) });
  const att = el(`<span class="lbl ui" style="font-size:${P(18, 21)}px;color:#1f2a37"><span style="background:#166534;color:#fff;border-radius:6px;padding:4px 8px;font:700 14px var(--hud)">XLS</span> attached file · Excel</span>`,
    { u: WIN[0], v: WIN[1] - P(1.2, 1.3), cls: 'chip', z: 18, style: 'background:#fff;border:2px solid #cfd6df' });
  W(S('mail1') + 0.4); t = go(0.5); fadeIn(mail, t, 0.5, { scale: 0.92 }); to(mail, t + 0.3, 0.6, { head: 1, sub: 1, l0: 1, l1: 1, note: 1 }); off.pose(t + 0.3, 2);
  const fake = el('Fake', { u: WIN[0] + P(2.2, 2.6), v: WIN[1] + P(1.4, 1.5), cls: 'stamp', r: -8, z: 19 });
  W(S('mail2') + 0.3); t = go(0.6); fadeIn(fake, t, 0.4, { scale: 1.6 }); fadeIn(att, t + 0.2, 0.4, { shift: [0, 0.12] });
  const four = el(`<div class="col" style="gap:6px"><span class="hd" style="font-size:${P(14, 16)}px;color:${COL.gold}">Since December</span><span class="ui" style="font-size:${P(20, 22)}px">📧📧📧📧 4 fake emails like it · nothing happened</span></div>`,
    { u: P(-3.2, 0), v: P(2.6, -5.6), cls: 'chip', z: 18 });
  W(S('mail3') + 0.3); fadeIn(four, go(0.5), 0.5, { shift: [0, 0.12] });
  const open = el(`<span class="lbl hd" style="font-size:${P(18, 20)}px">🖱️ Opened</span>`, { u: WIN[0] - P(2.2, 2.4), v: WIN[1] - P(1.2, 1.3), cls: 'chip f-red', z: 19 });
  W(S('mail4') + 0.2); t = go(0.6); to(day, t, 0.05, { d: 18 }); fadeOut(four, t, 0.3); fadeIn(open, t + 0.3, 0.4, { scale: 1.4 }); off.pose(t + 0.3, 1);

  // =====================================================================  4. THE CALENDAR (eight weeks of missed warnings)
  W(S('wk1') + dur('wk1') * 0.45); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([off, day, mail, att, fake, open], t);
  // three months; marks: [month, day, colour, label]
  const MON = [['March', 2021, 2, 31], ['April', 2021, 3, 30], ['May', 2021, 4, 31]];
  const startDow = (y, m) => (new Date(Date.UTC(y, m, 1)).getUTCDay() + 6) % 7;   // Monday first
  const MARKS = [[0, 18, 'r', 'File opened', 'wk1'], [0, 31, 'g', 'Antivirus warning: nobody looks', 'wk2'], [2, 7, 'g', 'Six central computers warn', 'wk4'],
    [2, 10, 'g', 'A hospital asks: “risk is low”', 'wk5'], [2, 12, 'g', 'Software company: threat not handled', 'wk6']];
  const cal = el(`<div class="lbl" style="gap:${P(26, 14)}px;align-items:flex-start;${P('', 'flex-direction:column;align-items:center')}">` + MON.map(([nm, y, m, nd], mi) =>
    `<div class="col" style="gap:6px"><span class="hd" style="font-size:${P(16, 18)}px;color:${COL.gold}">${K.rtl ? new Intl.DateTimeFormat('ar-EG-u-ca-gregory-nu-arab', {month: 'long', year: 'numeric', timeZone: 'UTC'}).format(Date.UTC(y, m, 1)) : nm + ' 2021'}</span><div style="display:grid;grid-template-columns:repeat(7,${P(40, 44)}px);gap:4px">` +
    Array.from({ length: startDow(y, m) }, () => '<i></i>').join('') +
    Array.from({ length: nd }, (_, d) => `<i class="d d${mi}-${d + 1}" style="display:grid;place-items:center;height:${P(34, 36)}px;border-radius:6px;background:#1b2738;font:600 ${P(13, 15)}px var(--ui);font-style:normal;color:#93a3b8">${d + 1}</i>`).join('') +
    '</div></div>').join('') + '</div>',
    { u: P(0, -0.0), v: P(0.9, 1.0), z: 31, props: { day: 0, marks: 0 }, s: P(1, 0.95) });
  {
    const days = [...cal.node.querySelectorAll('.d')], col = { r: COL.red, g: COL.gold }; let key = '';
    const idx = (mi, d) => MON.slice(0, mi).reduce((a, x) => a + x[3], 0) + d - 1;
    cal.fn = (tt, st) => { const p = Math.floor(st.day), mk = Math.floor(st.marks + 1e-6), k = p + '|' + mk; if (k === key) return; key = k;
      days.forEach((c, i) => { c.style.background = i < p ? '#2a3b57' : '#1b2738'; c.style.color = i < p ? '#eef2f7' : '#93a3b8'; c.style.outline = 'none'; });
      MARKS.slice(0, mk).forEach(([mi, d, cc]) => { const c = days[idx(mi, d)]; c.style.background = col[cc]; c.style.color = '#0a1220'; }); };
  }
  const note = el('', { u: 0, v: P(-3.0, -5.2), z: 32, props: { k: 0 }, fn: (tt, st, n) => { const k = Math.floor(st.k + 1e-6);
    n.innerHTML = k ? `<span class="lbl ui" style="font-size:${P(22, 24)}px;color:${MARKS[k - 1][2] === 'r' ? COL.red : COL.gold}">${K.rtl ? `<b>${arDate(new Date(Date.UTC(2021, MON[MARKS[k - 1][0]][2], MARKS[k - 1][1])))}</b><span>${MARKS[k - 1][3]}</span>` : `${MARKS[k - 1][0] === 0 ? 'March' : 'May'} ${MARKS[k - 1][1]}: ${MARKS[k - 1][3]}`}</span>` : ''; } });
  const wkc = el('', { u: P(0, 0), v: P(3.4, 5.4), z: 32, props: { w: 0 }, fn: (tt, st, n) => { n.innerHTML = `<span class="hd" style="font-size:${P(20, 22)}px">${K.rtl ? 'الأسبوع' : 'Week'} ${Math.max(1, Math.min(9, Math.ceil(st.w)))}${K.rtl ? '' : ' of the quiet weeks'}</span>`; } });
  [cal, note, wkc].forEach(x => set(x, t, { o: 1 }));
  // days pass in time with the narration (18 March .. 12 May = day index 17 .. 72)
  const dayAt = [[t, 17, 1], [S('wk2'), 30, 1], [S('wk4'), 37 + 30, 3], [S('wk5'), 40 + 30, 4], [S('wk6'), 42 + 30, 5]];
  dayAt.forEach(([tt, d, w], i) => { to(cal, tt, i ? 1.2 : 0.3, { day: d + 1 }, 'linear'); to(cal, tt + (i ? 1.0 : 0.2), 0.05, { marks: i + 1 }); to(note, tt + (i ? 1.0 : 0.2), 0.05, { k: i + 1 }); to(wkc, tt, 1.2, { w: Math.max(1, (d - 17) / 7) }); });
  const nobody = el(`<i class="em" style="font-size:${P(22, 23)}px;color:#eef2f7">…but nobody properly looks into it.</i>`, { u: 0, v: P(-3.7, -6.0), z: 32 });
  W(S('wk3') + 0.1); fadeIn(nobody, go(0.4), 0.4); fadeOut(nobody, S('wk4') - 0.1, 0.3);
  // 12 May evening: a hospital warns; HSE wrongly blames the hospital; no outside experts
  const eve = el(`<div class="col" style="gap:12px;white-space:normal;width:${P(1000, 720)}px">` +
    `<span class="lbl ui wa" style="font-size:${P(21, 23)}px">🏥 12 May, evening · a hospital: “Our network was broken into. It seems to come from you.”</span>` +
    `<span class="lbl ui wb" style="font-size:${P(21, 23)}px;color:${COL.red}">${cross(COL.red, 22)}The HSE wrongly decides the hospital is the problem.</span>` +
    `<span class="lbl ui wc" style="font-size:${P(21, 23)}px;color:${COL.red}">${cross(COL.red, 22)}No outside experts are called.</span></div>`,
    { u: 0, v: P(-2.2, -3.8), cls: 'chip s-gold', z: 33, props: { a: 0, b: 0, c: 0 }, fn: (tt, st, n) => { n.querySelector('.wa').style.opacity = st.a; n.querySelector('.wb').style.opacity = st.b; n.querySelector('.wc').style.opacity = st.c; } });
  W(S('wk7') + 0.1); t = go(0.5); fadeOut(note, t, 0.3); set(eve, t, { o: 1 }); to(eve, t, 0.4, { a: 1 }); to(cal, t, 0.5, { s: P(0.8, 0.72), v: P(1.5, 2.4) });
  to(eve, S('wk8') + 0.2, 0.4, { b: 1 }); to(eve, S('wk9') + 0.2, 0.4, { c: 1 });

  // =====================================================================  5. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-0.65, -0.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.6); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  6. FRIDAY MORNING
  W(S('f1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([shade, qt, qs, ring, cal, note, wkc, eve], t);
  const ck = el('', { u: P(-4.4, 0), v: P(2.7, 5.4), z: 32, props: { m: 60 }, fn: (tt, st, n) => { const m = Math.round(st.m);
    n.innerHTML = `<div class="col center" style="align-items:center;gap:2px"><span class="hd" style="font-size:${P(13, 16)}px;color:${COL.muted}">Friday 14 May</span><span class="num" style="font-size:${P(54, 56)}px">${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}</span></div>`; } });
  set(ck, t, { o: 1 });
  const hg2 = hosp(P(1.6, 0), P(0.6, 2.0), P(520, 520));
  set(hg2, t, { o: 1 });
  const lockT = el(`<span class="lbl ui" style="font-size:${P(22, 23)}px">🔒 Ransomware: files locked, nobody can use them</span>`, { u: P(1.6, 0), v: P(-2.2, -1.3), cls: 'chip s-red', z: 32 });
  to(hg2, S('f1') + 0.6, dur('f1') + dur('f2'), { red: 54 }, 'linear');
  W(S('f2') + 0.1); fadeIn(lockT, go(0.5), 0.5, { shift: [0, 0.12] });
  const desk = el(`<span class="lbl ui" style="font-size:${P(21, 23)}px">☎️☎️☎️ Hospitals call the national help desk: systems down</span>`, { u: P(1.6, 0), v: P(-3.1, -2.4), cls: 'chip s-gold', z: 32 });
  W(S('f3')); t = go(0.6); to(ck, t, 0.6, { m: 170 }); fadeIn(desk, t + 0.2, 0.5, { shift: [0, 0.12] });
  const off2 = el(`<div class="lbl" style="gap:22px;font-size:${P(46, 46)}px"><span style="position:relative">📧<b style="position:absolute;left:0;top:0;color:${COL.red}">⨯</b></span><span style="position:relative">☎️<b style="position:absolute;left:0;top:0;color:${COL.red}">⨯</b></span><span style="font:600 ${P(22, 23)}px var(--ui)">The HSE switches off its systems</span></div>`,
    { u: P(1.6, 0), v: P(-2.2, -3.6), cls: 'chip s-red', z: 33 });
  W(S('f4') + 0.1); t = go(0.5); fadeOut(lockT, t, 0.3); fadeOut(desk, t, 0.3); fadeIn(off2, t + 0.1, 0.5, { scale: 0.9 });
  const paper = el(`<span class="lbl ui" style="font-size:${P(24, 25)}px">📝 Back to pen and paper</span>`, { u: P(1.6, 0), v: P(-3.3, -4.9), cls: 'chip s-ice', z: 33 });
  W(S('f5') + 0.1); fadeIn(paper, go(0.5), 0.5, { shift: [0, 0.12] });
  const canc = el(`<div class="col" style="gap:8px"><span class="ui" style="font-size:${P(22, 24)}px"><b style="color:${COL.gold}">31 of 54</b> hospitals cancel some services</span><span class="ui" style="font-size:${P(22, 24)}px">☢️ Radiation treatment for cancer stops at <b style="color:${COL.red}">5 centres</b></span></div>`,
    { u: P(1.6, 0), v: P(-2.6, -4.0), cls: 'chip', z: 34 });
  W(S('f6') + 0.1); t = go(0.6); fadeOut(off2, t, 0.3); fadeOut(paper, t, 0.3); to(hg2, t, 0.6, { red: 0, gold: 31 }); fadeIn(canc, t + 0.2, 0.5, { shift: [0, 0.12] });
  // the Department of Health: warned on the 13th, called experts the same day
  const doh = el(`<div class="col" style="gap:10px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.green}">Meanwhile · the Department of Health</span>` +
    `<span class="ui" style="font-size:${P(22, 24)}px">13 May: a warning → it calls the country's cyber experts the same day</span><span class="lbl ui dd" style="font-size:${P(23, 25)}px;color:${COL.green}">${check(COL.green, 26)}Most of its systems were saved</span></div>`,
    { u: 0, v: P(0, 0), cls: 'chip s-green', z: 40, props: { ok: 0 }, fn: (tt, st, n) => { n.querySelector('.dd').style.opacity = st.ok; } });
  const dim = cover(1, 38);
  W(S('c1')); t = go(0.6); to(dim, t, 0.5, { o: 0.75 }); fadeIn(doh, t + 0.2, 0.5, { scale: 0.92 });
  W(S('c2') + 0.1); to(doh, go(0.4), 0.4, { ok: 1 });

  // =====================================================================  7. HOW IT ENDED
  W(S('e1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([ck, hg2, canc, doh, dim], t);
  const R = [['e1', '💰', 'One report: almost 20 million dollars demanded', 'The HSE did not pay'], ['e2', '🗓️', 'Back to normal: more than 4 months', ''], ['e3', '💶', 'About 51 million euros spent in 2021 alone', 'the full cost is not known']];
  const rIt = R.map(([id, ic, a, b], i) => el(`<div class="lbl" style="gap:16px;white-space:normal;width:${P(900, 700)}px"><span style="font-size:40px">${ic}</span><div class="col" style="gap:4px"><span class="ui" style="font-size:${P(23, 24)}px">${a}</span>${b ? `<i class="em" style="font-size:${P(19, 21)}px;color:${i ? '#93a3b8' : COL.green}">${b}</i>` : ''}</div></div>`,
    { u: 0, v: P(1.8 - i * 1.6, 3.2 - i * 2.4), cls: 'chip', z: 31 }));
  rIt.forEach((x, i) => { W(S(R[i][0]) + 0.2); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  8. THE REVIEW
  W(S('t1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt(rIt, t);
  const rep = el(`<div class="bk-bar">Independent review · December 2021</div><div style="padding:18px 24px;display:flex;flex-direction:column;gap:12px;font:${P(20, 22)}px var(--ui)">` +
    `<span class="hd" style="font-size:12px;color:#6b7785">Weak points named</span><span class="w1">🧑‍💻 Too little cyber expertise</span><span class="w2">🚨 No clear plan for warnings</span></div>`,
    { u: 0, v: P(0.9, 1.6), w: P(8.0, 7.4), cls: 'bank', z: 31, props: { a: 0 }, fn: (tt, st, n) => { n.querySelector('.w1').style.opacity = st.a > 0.2 ? 1 : 0; n.querySelector('.w2').style.opacity = st.a > 0.6 ? 1 : 0; } });
  set(rep, t, { o: 1 }); to(rep, S('t2') + 0.3, dur('t2') * 0.6, { a: 1 }, 'linear');
  const sum = el(line('Eight weeks of missed warnings: one opened file became an attack on the whole health service.', COL.gold, P(28, 28)), { u: 0, v: P(-2.4, -3.2), z: 31, style: 'white-space:normal;width:' + P(1100, 720) + 'px;text-align:center' });
  W(S('t3') + 0.2); fadeIn(sum, go(0.6), 0.6, { shift: [0, 0.12] });

  // =====================================================================  9. GO BACK (imagined)
  W(S('b1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([rep, sum], t);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  const off3 = X.office(3);
  [imag, off3].forEach(x => set(x, t, { o: 1 }));
  const m3 = X.mail({ name: 'Unknown sender', sub: 'Please see the attached file', lines: ['Hello,', 'Please open the attached file.'], u: WIN[0], v: WIN[1], w: P(6.3, 7.2) });
  set(m3, t, { o: 1, head: 1, sub: 1, l0: 1, l1: 1, note: 1 });
  const ask = el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;color:${COL.green}">${check(COL.green, 24)}Stops, thinks, tells the security team before opening</span>`, { u: WIN[0], v: WIN[1] - P(1.6, 1.6), cls: 'chip s-green', z: 19, style: 'white-space:normal;width:' + P(560, 680) + 'px' });
  W(S('b2') + 0.4); fadeIn(ask, go(0.5), 0.5, { shift: [0, 0.12] });
  const may = el(`<div class="col" style="gap:10px;white-space:normal;width:${P(1000, 720)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">13 May · a hospital warns again</span>` +
    `<span class="lbl ui" style="font-size:${P(22, 24)}px">📣 Someone tells the security team…</span><span class="lbl ui kk" style="font-size:${P(22, 24)}px;color:${COL.green}">📣📣 …and keeps telling, until someone acts.</span></div>`,
    { u: 0, v: P(0, 0), cls: 'chip s-gold', z: 33, props: { k: 0 }, fn: (tt, st, n) => { n.querySelector('.kk').style.opacity = st.k; } });
  const dim3 = cover(1, 30);
  W(S('b3')); t = go(0.6); to(dim3, t, 0.5, { o: 0.8 }); fadeIn(may, t + 0.2, 0.5, { scale: 0.92 });
  W(S('b4') + dur('b4') * 0.45); to(may, go(0.5), 0.5, { k: 1 });

  // =====================================================================  10. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, off3, m3, ask, may, dim3], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 38)}px">Ransomware</div>` +
    `<div class="disp" style="font-size:${P(28, 26)}px;color:${COL.gold}">locks the files, then asks for money</div></div>`, { u: 0, v: P(2.0, 4.0), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const ST = [['idea3', '📧', 'It starts small: one email, one file, one click'], ['idea4', '🕳️', 'The attacker hides for weeks, spreading quietly'], ['idea5', '🔒', 'Then everything is locked at once, and a ransom is asked'], ['idea6', '📤', 'Many also steal copies, and threaten to publish them']];
  const sIt = ST.map(([id, ic, s], i) => el(`<span class="lbl ui" style="font-size:${P(20, 23)}px;white-space:normal;width:${P(900, 680)}px"><span style="font-size:30px">${ic}</span>${s}</span>`, { u: 0, v: P(0.7 - i * 1.0, 2.0 - i * 1.3), cls: 'chip s-ice', z: 31 }));
  sIt.forEach((x, i) => { W(S(ST[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const fbi = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px">FBI · 2024</span><span class="disp" style="font-size:${P(32, 30)}px">🏥 Health care reported the most ransomware among the country's vital services</span></div>`, { u: 0, v: P(-0.4, -0.3), cls: 'chip', z: 31 });
  W(S('idea7')); t = go(0.5); [...sIt, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(fbi, t + 0.3, 0.6, { scale: 0.9 });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">` +
    ['📧 An email you did not expect', '📎 A file to open', '⚠️ “Enable content”', '🚨 Security warnings about strange tools'].map(s => `<span class="chip small f-red hd" style="font-size:${P(16, 20)}px">${s}</span>`).join('') + '</div>', { u: 0, v: P(1.4, 2.6), z: 32 });
  W(S('idea8')); t = go(0.5); fadeOut(fbi, t, 0.4); fadeIn(signs, t + 0.2, 0.5, { scale: 1.2 });
  const DEF = [['idea10', '📎 Do not open files you did not expect: ask first'], ['idea11', '🚨 Treat every warning as real until someone checks it'], ['idea12', '📝 Keep paper plans ready: care goes on without computers']];
  const dIt = DEF.map(([id, s], i) => el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(900, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(-0.4 - i * 1.05, -0.4 - i * 1.5), cls: 'chip s-green', z: 32 }));
  dIt.forEach((x, i) => { W(S(DEF[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, signs, ...dIt], t);
  const c1 = el(`<span class="ui" style="font-size:${P(25, 25)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">📎 Think before you open a file you did not expect.</span>`, { u: 0, v: P(2.4, 3.6), z: 30 });
  const c2 = el(`<span class="ui" style="font-size:${P(25, 25)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">🚨 A warning appears? Tell someone, and keep telling until someone acts.</span>`, { u: 0, v: P(1.3, 2.1), z: 30 });
  W(S('close1') + 0.3); fadeIn(c1, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('close2') + 0.1); fadeIn(c2, go(0.5), 0.5, { shift: [0, 0.12] });
  const dc3 = dur('close3');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(-0.6, -0.6) - j * P(1.0, 1.1), cls: 'disp', z: 31, style: `font-size:${P(41, 36)}px;color:${c}` }));
  words.forEach((w, j) => { W(S('close3') + dc3 * j / 3 - 0.1); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close3') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">Eight Quiet Weeks</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Sources: "Conti cyber attack on the HSE", independent post-incident review (PwC), December 2021; Comptroller and Auditor General, 2022. Concept: FBI Internet Crime Report 2024.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The email, screens and calendar are rebuilt. The ending is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); [c1, c2, ...words].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
