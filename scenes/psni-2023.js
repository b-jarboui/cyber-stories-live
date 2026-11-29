// psni-2023 "The Hidden Sheet". Form: minute by minute. Facts: lessons/psni-2023/facts.md
// (ICO penalty notice; PSNI statements; independent review). No names are shown anywhere: the list is drawn blurred.
import { arDate } from '../arabic.js';
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, U, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, cover, dip } = K;
  const X = kit(K), { W, go, check, cross } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  const NI = merc(-6.6, 54.6);
  cam(0, 0, NI, 2.5);
  let back = cover(1, 2); set(back, 0, { o: 1 });
  const hm = m => `${Math.floor(m / 60)}:${String(Math.round(m) % 60).padStart(2, '0')}`;

  // ---------- the spreadsheet: tabs at the bottom; props: tabs (which tabs remain: 0 all, 1 only Table + dots), dots, open (the hidden list), big
  // object text at least 4% of the frame height (laptop 40 px shown at scale 0.8+, phone 58 px)
  const OT = P(40, 58), BAR = P(64, 84), TABH = P(80, 104), SHW = P(7.8, 7.4), SHH = P(5.2, 6.5);
  const GC = P('1fr 0.7fr 1.2fr', '0.8fr 0.7fr 1.4fr');
  const blurRow = () => `<div style="display:grid;grid-template-columns:${GC};gap:10px;padding:${P(6, 8)}px 12px;border-bottom:1px solid #e5e9ef">${[0, 1, 2].map(() => `<span style="height:${P(16, 22)}px;border-radius:5px;background:#c7cfda;filter:blur(1.5px)"></span>`).join('')}</div>`;
  const barH = s => `<div class="bk-bar" style="height:${BAR}px;font-size:${OT}px;color:#1f2a37"><span class="dots"><i></i><i></i><i></i></span>${s}</div>`;
  const sheet = el(`${barH('📊 answer.xlsx')}
    <div class="pg pg-t" style="padding:14px 18px;font:${OT}px/1.2 var(--ui);color:#1f2a37"><div style="display:grid;grid-template-columns:2fr 1fr;border:1px solid #cfd6df">${[['Rank', 'Number'], ['Constable', '…'], ['Sergeant', '…'], ['Inspector', '…'], ['…', '…']].map((r, i) => `<span style="padding:${P(6, 7)}px 12px;border-bottom:1px solid #e5e9ef;${i ? '' : 'font-weight:700;background:#f1f5f9'}">${r[0]}</span><span style="padding:${P(6, 7)}px 12px;border-bottom:1px solid #e5e9ef;${i ? '' : 'font-weight:700;background:#f1f5f9'}">${r[1]}</span>`).join('')}</div></div>
    <div class="pg pg-l" style="position:absolute;left:0;right:0;top:${BAR}px;bottom:${TABH}px;padding:10px 12px;background:#fff;font:${OT}px/1.2 var(--ui);color:#1f2a37"><div style="display:grid;grid-template-columns:${GC};gap:10px;padding:6px 12px;font-weight:700;background:#fee2e2">${P(['Surname', 'Job', 'Workplace'], ['Name', 'Job', 'Workplace']).map(s => `<span>${s}</span>`).join('')}</div>${Array.from({ length: 7 }, blurRow).join('')}<div style="padding:6px 12px;color:#b91c1c;font-weight:700">… 9,483 rows</div></div>
    <div class="tabs" style="position:absolute;left:0;right:0;bottom:0;height:${TABH}px;background:#e8edf3;display:flex;align-items:flex-end;gap:6px;padding:0 10px;font:600 ${OT}px/1.2 var(--ui);white-space:nowrap"></div>`,
    { u: P(2.6, 0), v: P(-0.1, -2.3), w: SHW, cls: 'bank', z: 30, style: `height:${SHH * 100}px`, props: { tabs: 0, dots: 0, open: 0, hl: 0 } });
  {
    const tabs = sheet.node.querySelector('.tabs'), L = sheet.node.querySelector('.pg-l'); let key = '';
    sheet.fn = (tt, st) => {
      L.style.opacity = st.open; const k = `${Math.round(st.tabs)}|${st.dots > 0.5}|${st.open > 0.5}|${st.hl > 0.5}`; if (k === key) return; key = k;
      const tb = (s, on, red) => `<span style="padding:${P('8px 16px', '10px 18px')};border-radius:10px 10px 0 0;background:${on ? '#fff' : '#d5dce5'};${red ? 'color:#b91c1c;' : ''}">${s}</span>`;
      const dots = st.dots > 0.5 ? `<span style="padding:${P('8px 14px', '10px 16px')};border-radius:10px 10px 0 0;background:${st.hl > 0.5 ? '#fde68a' : '#d5dce5'};${st.hl > 0.5 ? 'outline:4px solid #f59e0b' : ''};font-weight:800">⋯</span>` : '';
      tabs.innerHTML = (st.open > 0.5 ? tb('Table', false) + tb(P('Staff list (was hidden)', 'Staff list'), true, true) : Math.round(st.tabs) === 0 ? tb('Table', true) + tb(P('Sheet 2', 'Tab 2'), false) + tb(P('Sheet 3', 'Tab 3'), false) + dots : tb('Table', true) + dots);
    };
  }
  // ---------- the illustrated scenes (web/art/psni-2023/scNN.png): full frame, slow push-in or pan through props zm, fx, fy
  const IA = 1671 / 941;
  let pz = 22;
  function pic(n, init) {
    const PW = VW * U, PH = VH * U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:${COL.navy}"><img src="${K.art}psni-2023/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(PW, PH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(PW - iw, PW / 2 - st.fx * iw)), y = Math.min(0, Math.max(PH - ih, PH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  const drift = (it, t0, d, p) => to(it, t0, d, p, 'linear');
  // ---------- one caption at a time: a dark band, 6%+ of the frame height; laptop at the bottom, phone at the top or bottom
  const CAP = P(52, 86);
  let capCur = null;
  function say(t0, s, { c = '#F6F8FB', top = false, mid = false, dy = 0.3, v = 0 } = {}) {
    if (capCur) fadeOut(capCur, t0, 0.2);
    capCur = null;
    if (!s) return null;
    const html = `<div style="box-sizing:border-box;width:max-content;max-width:${Math.round(P(0.9, 0.94) * VW * U)}px;text-align:center;white-space:normal;background:rgba(8,14,26,.84);border-radius:${Math.round(CAP * 0.34)}px;padding:${Math.round(CAP * 0.2)}px ${Math.round(CAP * P(0.5, 0.3))}px ${Math.round(CAP * 0.24)}px;box-shadow:0 10px 34px rgba(0,0,0,.4);font:800 ${CAP}px/1.16 var(--ui);color:${c}">${s}</div>`;
    const pt = top && K.portrait;
    capCur = el(html, mid ? { u: 0, v, z: 40 } : pt ? { u: 0, v: VH / 2 - dy, anchor: 't', z: 40 } : { u: 0, v: -VH / 2 + P(0.22, 0.3), anchor: 'b', z: 40 });
    fadeIn(capCur, t0 + 0.2, 0.3, { shift: [0, pt ? -0.08 : 0.08] });
    return capCur;
  }
  const SIDE = P([-4.3, 0.1], [0, 3.4]), SW = P(4.6, 7.4);
  const side = (html, dv = 0) => el(`<div class="col${P('', ' center')}" style="gap:12px;white-space:normal;width:${SW * 100}px;${P('', 'align-items:center;text-align:center')}">${html}</div>`, { u: SIDE[0], v: SIDE[1] + dv, z: 31 });
  const clock = (u, v) => el('', { u, v, z: 33, props: { m: 14 * 60 + 30, d: 8 }, fn: (tt, st, n) => {
    n.innerHTML = `<div class="col center" style="align-items:center;gap:2px"><span class="hd" style="font-size:${P(32, 58)}px;color:${COL.muted}">${K.rtl ? arDate(new Date(Date.UTC(2023, 7, Math.round(st.d)))) : `${Math.round(st.d)} August 2023`}</span><span class="num" style="font-size:${P(72, 96)}px">${hm(st.m)}</span></div>`; } });

  // =====================================================================  1. THE NUMBER
  const num = el('', { u: 0, v: P(2.2, 3.6), cls: 'num', z: 30, style: `font-size:${P(130, 130)}px;color:${COL.gold}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('open1')) / Math.max(0.5, dur('open1') - 0.2))); n.textContent = Math.round(9483 * (1 - Math.pow(1 - a, 3))).toLocaleString('en-US'); } });
  set(num, S('open1') - 0.1, { o: 1 });
  const cap = el(`<i class="em" style="font-size:${P(40, 60)}px;line-height:1.2;color:#eef2f7;white-space:normal;display:block;width:${P(1100, 740)}px;text-align:center">police officers and staff: surnames, jobs and workplaces put online by one spreadsheet</i>`, { u: 0, v: P(-0.3, -0.2), z: 30 });
  W(S('open2') + 0.3); fadeIn(cap, go(0.6), 0.6);
  const mis = el(`<div class="lbl" style="gap:20px;flex-direction:${P('row', 'column')}"><span class="chip s-green hd" style="font-size:${P(40, 60)}px;text-decoration:line-through;color:#93a3b8">An attack</span><span class="chip f-gold hd" style="font-size:${P(40, 60)}px">A mistake</span></div>`, { u: 0, v: P(-2.6, -4.6), z: 30 });
  W(S('open3') + 0.2); fadeIn(mis, go(0.5), 0.5, { scale: 1.3 });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:${P(34, 58)}px">A true story</span>` +
    `<div class="disp" style="font-size:${P(80, 84)}px;white-space:nowrap">The Hidden Sheet</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); [num, cap, mis].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. AN ORDINARY REQUEST (the map once, then the office)
  const niPin = pin(NI, COL.teal);
  W(S('req1') - 0.8); t = go(0.4); fadeOut(tc, t, 0.4);
  t = go(0.4); fadeOut(back, t, 0.4); fadeIn(niPin, t, 0.4);
  t = go(1.8); cam(t, 1.8, merc(-6.6, 54.7), P(9, 6));
  const st1 = say(go(0.6), `Northern Ireland · <span style="color:${COL.gold}">August 2023</span>`);
  W(S('req1') + dur('req1') * 0.55); const secret = say(go(0.5), '🤫 Many officers keep their job secret');
  back = cover(1, 3);
  const form = el(`${barH('🌐 A public website')}<div style="padding:${P(22, 28)}px 28px;display:flex;flex-direction:column;gap:${P(14, 20)}px;font:${OT}px/1.2 var(--ui);color:#1f2a37"><span style="color:#6b7785">3 August · to the police (PSNI)</span><b>How many officers are there at each rank?</b></div>`,
    { u: 0, v: P(0.4, 1.0), w: P(9.6, 7.6), cls: 'bank', z: 31 });
  W(S('req2') - 0.2); t = go(0.6); fadeOut(niPin, t, 0.4); say(t, null); to(back, t, 0.6, { o: 1 }); fadeIn(form, t + 0.3, 0.5, { shift: [0, 0.15] });
  // the staff records office (scene 1): the picture fills the frame; the spreadsheet then sits on top as a close-up card
  const sc01 = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.64, fy: 0.5 }));
  const t01 = S('req4') - 0.4, tSh = S('req4') + dur('req4') * 0.6;
  fadeIn(sc01, t01, 0.5); fadeOut(form, t01, 0.4);
  drift(sc01, t01 + 0.5, S('dots4') - t01, P({ zm: 1.08, fx: 0.4, fy: 0.48 }, { zm: 1.04 }));
  if (K.portrait) to(sc01, tSh, 2.5, { fx: 0.36 }, 'smooth');
  say(t01, `A big staff list ${K.rtl ? '←' : '→'} a small table`, { top: true });
  const SH1 = P({ u: K.rtl ? -3.6 : 3.6, v: 0.7, s: 0.8 }, { u: 0, v: -3.65, s: 1 });
  W(tSh); t = go(0.6); set(sheet, t, { tabs: 0, dots: 1, ...SH1 }); fadeIn(sheet, t, 0.5, { shift: [0, -0.15] });

  // =====================================================================  3. THREE DOTS
  W(S('dots1') + 0.1); say(go(0.6), `<span style="color:${COL.gold}">7 August</span> · a second person gets the file`, { top: true });
  W(S('dots2') + 0.2); say(go(0.5), 'They delete the tabs they can see', { top: true }); to(sheet, S('dots2') + dur('dots2') * 0.7, 0.05, { tabs: 1 });
  W(S('dots3') + 0.2); t = go(0.6); to(sheet, t, 0.05, { hl: 1 }); say(t, `One tab is hidden: only three dots <span style="background:#fde68a;color:#0a1220;border-radius:10px;padding:0 12px">⋯</span>`, { top: true, c: COL.gold });
  // scene 2: the colleague walks out; the file stays open on the screen
  const sc02 = pic('02', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.36, fy: 0.5 }));
  const t02 = S('dots4') - 0.4;
  fadeIn(sc02, t02, 0.5); fadeOut(sc01, t02 + 0.52, 0.05); fadeOut(sheet, t02, 0.4);
  drift(sc02, t02 + 0.5, S('pm1') - t02, P({ zm: 1.06, fx: 0.58, fy: 0.48 }, { zm: 1.03 }));
  if (K.portrait) to(sc02, t02 + 0.6, dur('dots4'), { fx: 0.76 }, 'smooth');
  W(S('dots4') + 0.1); say(go(0.5), '☎️ Called away… back 5 or 10 minutes later');

  // =====================================================================  4. YOUR TURN (over the empty desk)
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.9), cls: 'disp', z: 50, style: `font-size:${P(64, 80)}px;white-space:normal;width:${P(1100, 720)}px;text-align:center` });
  const qs = el('Stop', { u: 0, v: P(1.55, 2.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(40, 64)}px;border-radius:12px` });
  const dd = el(`<span class="chip hd" style="font-size:${P(60, 90)}px;background:#fde68a;color:#0a1220">⋯</span>`, { u: 0, v: P(-0.7, -0.9), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-2.0, -2.5), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); say(t, null); to(shade, t, 0.5, { o: 0.74 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 }); fadeIn(dd, t + 0.5, 0.4, { scale: 1.5 });
  W(S('turn') + dur('turn') * 0.6); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. HALF PAST TWO (minute by minute)
  W(S('pm1') - 0.5); t = go(0.45); [shade, qt, qs, dd, ring, sc02].forEach(x => fadeOut(x, t, 0.45));
  const ck = clock(P(-3.4, 0), P(2.4, 5.4));
  const LOG = [['pm1', '7 August: visible tabs deleted, file sent back'], ['pm2', '8 August: more people check only what they can see'], ['pm3', 'The answer goes online'],
    ['pm4', 'Behind the dots, the big list is still there'], ['pm5', 'Every officer and staff member is on it', 1], ['alarm1', 'Officers alert the service'], ['alarm2', 'The website hides the file'], ['alarm3', 'The file is deleted']];
  W(S('pm1') + 0.2); t = go(0.5); set(sheet, t, { u: P(3.4, 0), v: P(-0.2, -3.65), s: P(0.9, 1) }); fadeIn(sheet, t, 0.5);
  const evs = LOG.map(([id, s, red]) => { const x = el(`<div style="box-sizing:border-box;width:${P(600, 760)}px;padding:${P(20, 24)}px ${P(26, 28)}px;background:#fff;border-radius:18px;border-left:12px solid ${red ? '#dc2626' : '#f59e0b'};box-shadow:0 16px 44px rgba(0,0,0,.5);font:700 ${OT}px/1.22 var(--ui);color:${red ? '#b91c1c' : '#1f2a37'};white-space:normal">${s}</div>`, { u: P(-3.4, 0), v: P(-0.5, 1.55), z: 31 });
    const a = S(id) + 0.2; fadeIn(x, a, 0.4, { shift: [0, 0.12] }); return [x, a]; });
  evs.forEach(([x], i) => { if (evs[i + 1]) fadeOut(x, evs[i + 1][1], 0.25); });
  const lg = evs[evs.length - 1][0];
  to(ck, S('pm3'), 0.05, { o: 1 });
  set(ck, S('pm3'), { m: 14 * 60 + 30, d: 8 });
  to(sheet, S('pm4') + dur('pm4') * 0.4, 0.8, { open: 1, hl: 0 });
  to(ck, S('alarm1') + 0.2, 0.6, { m: 16 * 60 + 10 }); to(ck, S('alarm2') + 0.2, 0.6, { m: 16 * 60 + 51 }); to(ck, S('alarm3') + 0.2, 0.6, { m: 17 * 60 + 27 });
  to(sheet, S('alarm3') + 0.4, 0.6, { o: 0 });
  const online = el(`<div class="col center" style="align-items:center;gap:6px;white-space:normal;width:${P(560, 740)}px;text-align:center"><span class="hd" style="font-size:${P(34, 58)}px">One report: public for almost</span><span class="num" style="font-size:${P(96, 130)}px;color:${COL.red}">2½ hours</span></div>`, { u: P(3.4, 0), v: P(-0.4, -3.4), z: 34 });
  W(S('alarm4') + 0.1); fadeIn(online, go(0.5), 0.5, { scale: 0.85 });

  // =====================================================================  6. AFTERWARDS
  W(S('after1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([ck, lg, online, sheet], t);
  // one fact at a time (no stack); from after3 the moving-house picture (scene 3) fills the frame
  const aIt = [];
  W(S('after1') + 0.2); aIt.push(say(go(0.5), '⚠️ Six days later: police assume people who want to frighten officers have the file', { mid: true, c: COL.red }));
  W(S('after2') + 0.2); aIt.push(say(go(0.5), '📞 More than 4,000 staff contact the police threat team', { mid: true }));
  const sc03 = pic('03', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.44, fy: 0.5 }));
  const t03 = S('after3') - 0.4;
  fadeIn(sc03, t03, 0.5);
  drift(sc03, t03 + 0.5, S('idea1') - t03, P({ zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.04, fx: 0.56 }));
  W(S('after3') + 0.1); aIt.push(say(go(0.5), '🏠 One officer moves house for safety'));
  W(S('after4') + 0.2); aIt.push(say(go(0.5), `⚖️ The ICO fine: <span style="color:${COL.gold}">£750,000</span>`));
  W(S('after5') + 0.2); aIt.push(say(go(0.5), 'Experts: the whole way of working was weak'));
  aIt.push(sc03);

  // =====================================================================  7. THE CHECK (a spreadsheet holds more than you see)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt(aIt, t);
  set(sheet, t, { o: 1, u: 0, v: P(0.6, -1.0), s: P(0.9, 1), open: 0, tabs: 0, dots: 1, hl: 0 });
  const more = say(t, 'A spreadsheet can hold more than you see', { c: COL.gold, top: true });
  W(S('idea2') + 0.2); t = go(0.6); const hidT = say(t, 'Tabs, rows and columns can be hidden', { top: true }); to(sheet, t + 0.3, 0.05, { hl: 1 });
  W(S('idea3') + 0.2); const each = say(go(0.5), 'No one opened what was behind the dots', { top: true });

  // =====================================================================  8. GO BACK (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([more, hidT, each], t);
  set(sheet, t, { u: P(2.6, 0), v: P(0.4, 2.2), s: 1, open: 0, tabs: 1, dots: 1, hl: 0 });
  const imag = el('Imagine', { u: -VW / 2 + 0.3, v: VH / 2 - P(0.3, 0.3), anchor: 'tl', cls: 'chip small f-green hd', z: 41, style: `font-size:${P(32, 58)}px` });
  set(imag, t, { o: 1 });
  const same = say(t + 0.2, `<span style="color:${COL.gold}">7 August</span>: the same file, the same dots`, { top: true, dy: 1.15 });
  set(sheet, t, { v: P(0.4, -2.5) });
  // scene 4: they stop and ask a colleague; the colleague points at the three dots
  const sc04 = pic('04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.56, fy: 0.5 }));
  const t04 = S('back3') - 0.4;
  fadeIn(sc04, t04, 0.5); fadeOut(sheet, t04, 0.4);
  drift(sc04, t04 + 0.5, S('con1') - t04, P({ zm: 1.06, fx: 0.45, fy: 0.45 }, { zm: 1.03, fx: 0.62 }));
  W(S('back3') + 0.1); const q0 = say(go(0.5), 'This time they stop and ask a colleague');
  W(S('back4') - 0.1); const q = say(go(0.5), '“What is behind these three dots?”', { c: COL.gold });
  // the screen as a close-up card over the monitor (laptop: left; phone: top)
  const SH4 = P({ u: K.rtl ? 3.6 : -3.6, v: 0.3, s: 0.8 }, { u: 0, v: -3.8, s: 1 });
  W(S('back5') + 0.2); t = go(0.6); set(sheet, t, { ...SH4, open: 0, hl: 0 }); fadeIn(sheet, t, 0.4, { shift: [0, -0.12] }); to(sheet, t + 0.6, 0.6, { open: 1 });
  const a = say(t + 0.3, P('“Let us open it. That is the whole staff list. It must not go out.”', '“That is the whole staff list!”'), { top: true, dy: 1.15 });
  const clean = el(`${barH('📊 answer-clean.xlsx')}<div style="padding:${P(18, 22)}px 24px;font:700 ${OT}px/1.2 var(--ui);color:#1f2a37;display:flex;align-items:center;gap:16px">${check('#15803d', OT)} Only the small table</div>`, { u: SH4.u, v: P(SH4.v, -5.4), s: SH4.s, w: SHW, cls: 'bank', z: 32 });
  W(S('back6') + 0.2); t = go(0.6); fadeOut(sheet, t, 0.3); fadeIn(clean, t, 0.5, { shift: [0, 0.2] });
  const nf = say(t, 'A new, clean file', { top: true, dy: 1.15 });

  // =====================================================================  9. THE IDEA BEHIND IT
  W(S('con1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([sheet, imag, same, q0, q, a, nf, clean, sc04], t);
  // the lesson's pictures stay behind the idea and the summary: new crops, slow moves, one at a time
  let bgCur = null;
  const bg = (t0, n, a, b, d) => { const it = pic(n, a); fadeIn(it, t0, 0.5); if (bgCur) fadeOut(bgCur, t0 + 0.52, 0.05); bgCur = it; drift(it, t0 + 0.5, d, b); return it; };
  const span = (a, b) => S(b) - S(a) + 0.4;
  bg(t, '01', P({ zm: 1.3, fx: 0.62, fy: 0.5 }, { zm: 1, fx: 0.58, fy: 0.5 }), P({ zm: 1.4, fx: 0.6 }, { fx: 0.66 }), span('con1', 'con3'));
  bg(S('con3') - 0.4, '02', P({ zm: 1.25, fx: 0.33, fy: 0.55 }, { zm: 1, fx: 0.3, fy: 0.5 }), P({ zm: 1.35 }, { fx: 0.36 }), span('con3', 'con4'));
  bg(S('con4') - 0.4, '04', P({ zm: 1.5, fx: 0.33, fy: 0.55 }, { zm: 1.15, fx: 0.32, fy: 0.55 }), P({ zm: 1.6, fx: 0.3 }, { zm: 1.22 }), span('con4', 'con5'));
  bg(S('con5') - 0.4, '03', P({ zm: 1.1, fx: 0.4, fy: 0.4 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.2 }, { fx: 0.5 }), span('con5', 'con6'));
  bg(S('con6') - 0.4, '02', P({ zm: 1.15, fx: 0.72, fy: 0.4 }, { zm: 1, fx: 0.78, fy: 0.5 }), P({ zm: 1.25, fx: 0.76 }, { fx: 0.72 }), span('con6', 'con7'));
  bg(S('con7') - 0.4, '04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }), P({ zm: 1.12, fx: 0.55 }, { fx: 0.64 }), span('con7', 'close1'));
  bg(S('close1') - 0.2, '01', P({ zm: 1.15, fx: 0.4, fy: 0.45 }, { zm: 1, fx: 0.36, fy: 0.5 }), P({ zm: 1, fx: 0.5 }, { fx: 0.62 }), span('close1', 'close5'));
  bg(S('close5') - 0.4, '04', P({ zm: 1.1, fx: 0.6, fy: 0.4 }, { zm: 1, fx: 0.62, fy: 0.5 }), P({ zm: 1.2 }, { zm: 1.06 }), 12);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 0.8), cls: 'chip small f-gold hd', z: 41, style: `font-size:${P(32, 58)}px` });
  fadeIn(kick2, t + 0.2, 0.4);
  const two = (a, b) => `${a}<div style="color:${COL.gold};font-size:${P(40, 64)}px;font-weight:700;margin-top:${P(10, 14)}px">${b}</div>`;
  W(S('con2')); say(go(0.6), two('A data breach by mistake', 'personal information sent where it should not go'));
  const dc3 = dur('con3');
  ['📧 The wrong email address', '📎 The wrong attachment', '⋯ Hidden data inside a file'].forEach((s, i) => { W(S('con3') + 0.1 + dc3 * i / 3); say(go(0.4), s); });
  W(S('con4') + 0.2); say(go(0.5), '📊 Spreadsheets can hide tabs, rows and columns');
  W(S('con5') + 0.2); say(go(0.5), two('A serious leak of personal data: report it within', '72 hours · UK and EU law'));
  const dc6 = dur('con6');
  ['🗂️ A file made from a bigger system', '⋯ A hidden tab', '⏱️ A rush to send'].forEach((s, i) => { W(S('con6') + 0.1 + dc6 * i / 3); say(go(0.4), `<div style="color:${COL.red};font-size:${P(36, 58)}px;margin-bottom:${P(8, 12)}px">Warning sign</div>${s}`); });
  const DEF = [['con7', '🔍 Before you send, look for anything hidden'], ['con8', '📄 Better: copy only the answer into a new, clean file'], ['con9', '👥 A second person checks the file itself, not only the screen'], ['con10', '📣 Sent by mistake? Tell someone at once']];
  DEF.forEach(([id, s]) => { W(S(id) + 0.1); say(go(0.5), `<div style="color:${COL.green};font-size:${P(36, 58)}px;margin-bottom:${P(8, 12)}px">The defence</div>${s}`); });
  const signs = capCur, dIt = [];

  // =====================================================================  10. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, signs, ...dIt], t);
  const C = [['close2', '🔍 Before a file leaves the office, stop. Look for hidden tabs, rows and columns.'], ['close3', '📄 Or copy only the answer into a new file.'], ['close4', '📣 One goes out by mistake? Tell your boss at once.']];
  W(S('close1') + 0.1); say(go(0.5), 'So remember this story', { c: COL.gold });
  const cIt = C.map(([id, s]) => { W(S(id) + 0.1); return say(go(0.5), s); });
  const dc5 = dur('close5');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(-0.9, -1.6) - j * P(1.15, 1.7), cls: 'disp', z: 41, style: `font-size:${P(72, 64)}px;color:${c};white-space:nowrap;background:rgba(8,14,26,.84);border-radius:20px;padding:4px 30px 10px` }));
  W(S('close5') - 0.3); t = go(0.4); cIt.forEach(x => fadeOut(x, t, 0.4));
  words.forEach((w, j) => { W(S('close5') + dc5 * j / 3); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close5') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:max-content;max-width:${(VW - 0.6) * 100}px;background:rgba(8,14,26,.86);border-radius:24px;padding:${P(28, 40)}px ${P(56, 40)}px">` +
    `<span class="hd" style="font-size:${P(34, 58)}px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(80, 64)}px;white-space:nowrap">The Hidden Sheet</div></div>`,
    { u: 0, v: P(-2.2, -3.5), z: 41 });
  t = go(0.4); words.forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
