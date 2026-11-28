// psni-2023 "The Hidden Sheet". Form: minute by minute. Facts: lessons/psni-2023/facts.md
// (ICO penalty notice; PSNI statements; independent review). No names are shown anywhere: the list is drawn blurred.
import { arDate } from '../arabic.js';
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, cover, dip } = K;
  const X = kit(K), { W, go, check, cross } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  const NI = merc(-6.6, 54.6);
  cam(0, 0, NI, 2.5);
  let back = cover(1, 2); set(back, 0, { o: 1 });
  const hm = m => `${Math.floor(m / 60)}:${String(Math.round(m) % 60).padStart(2, '0')}`;

  // ---------- the spreadsheet: tabs at the bottom; props: tabs (which tabs remain: 0 all, 1 only Table + dots), dots, open (the hidden list), big
  const blurRow = () => `<div style="display:grid;grid-template-columns:1.2fr 1fr 1.4fr 1.4fr;gap:8px;padding:5px 10px;border-bottom:1px solid #e5e9ef">${[0, 1, 2, 3].map(() => `<span style="height:13px;border-radius:4px;background:#c7cfda;filter:blur(1.5px)"></span>`).join('')}</div>`;
  const sheet = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>📊 answer.xlsx</div>
    <div class="pg pg-t" style="padding:14px 18px;font:${P(17, 20)}px var(--ui);color:#1f2a37"><div style="display:grid;grid-template-columns:2fr 1fr;border:1px solid #cfd6df">${[['Rank', 'Number'], ['Constable', '…'], ['Sergeant', '…'], ['Inspector', '…'], ['Chief inspector', '…'], ['…', '…']].map((r, i) => `<span style="padding:6px 10px;border-bottom:1px solid #e5e9ef;${i ? '' : 'font-weight:700;background:#f1f5f9'}">${r[0]}</span><span style="padding:6px 10px;border-bottom:1px solid #e5e9ef;${i ? '' : 'font-weight:700;background:#f1f5f9'}">${r[1]}</span>`).join('')}</div></div>
    <div class="pg pg-l" style="position:absolute;left:0;right:0;top:46px;bottom:48px;padding:10px 12px;background:#fff;font:${P(14, 16)}px var(--ui);color:#1f2a37"><div style="display:grid;grid-template-columns:1.2fr 1fr 1.4fr 1.4fr;gap:8px;padding:5px 10px;font-weight:700;background:#fee2e2">${['Surname', 'Rank', 'Job', 'Workplace'].map(s => `<span>${s}</span>`).join('')}</div>${Array.from({ length: 9 }, blurRow).join('')}<div style="padding:6px 10px;color:#b91c1c;font-weight:700">… 9,483 rows</div></div>
    <div class="tabs" style="position:absolute;left:0;right:0;bottom:0;height:48px;background:#e8edf3;display:flex;align-items:flex-end;gap:4px;padding:0 10px;font:600 ${P(15, 17)}px var(--ui)"></div>`,
    { u: P(2.6, 0), v: P(-0.1, -2.3), w: P(7.8, 7.4), cls: 'bank', z: 30, style: `height:${P(5.6, 5.4) * 100}px`, props: { tabs: 0, dots: 0, open: 0, hl: 0 } });
  {
    const tabs = sheet.node.querySelector('.tabs'), L = sheet.node.querySelector('.pg-l'); let key = '';
    sheet.fn = (tt, st) => {
      L.style.opacity = st.open; const k = `${Math.round(st.tabs)}|${st.dots > 0.5}|${st.open > 0.5}|${st.hl > 0.5}`; if (k === key) return; key = k;
      const tb = (s, on, red) => `<span style="padding:8px 14px;border-radius:8px 8px 0 0;background:${on ? '#fff' : '#d5dce5'};${red ? 'color:#b91c1c;' : ''}">${s}</span>`;
      const dots = st.dots > 0.5 ? `<span style="padding:6px 12px;border-radius:8px 8px 0 0;background:${st.hl > 0.5 ? '#fde68a' : '#d5dce5'};${st.hl > 0.5 ? 'outline:3px solid #f59e0b' : ''};font-weight:800">⋯</span>` : '';
      tabs.innerHTML = (st.open > 0.5 ? tb('Table', false) + tb('Staff list (was hidden)', true, true) : Math.round(st.tabs) === 0 ? tb('Table', true) + tb('Sheet 2', false) + tb('Sheet 3', false) + dots : tb('Table', true) + dots);
    };
  }
  const SIDE = P([-4.3, 0.1], [0, 3.4]), SW = P(4.6, 7.4);
  const side = (html, dv = 0) => el(`<div class="col${P('', ' center')}" style="gap:12px;white-space:normal;width:${SW * 100}px;${P('', 'align-items:center;text-align:center')}">${html}</div>`, { u: SIDE[0], v: SIDE[1] + dv, z: 31 });
  const clock = (u, v) => el('', { u, v, z: 33, props: { m: 14 * 60 + 30, d: 8 }, fn: (tt, st, n) => {
    n.innerHTML = `<div class="col center" style="align-items:center;gap:2px"><span class="hd" style="font-size:${P(13, 16)}px;color:${COL.muted}">${K.rtl ? arDate(new Date(Date.UTC(2023, 7, Math.round(st.d)))) : `${Math.round(st.d)} August 2023`}</span><span class="num" style="font-size:${P(54, 56)}px">${hm(st.m)}</span></div>`; } });

  // =====================================================================  1. THE NUMBER
  const num = el('', { u: 0, v: P(1.4, 2.4), cls: 'num', z: 30, style: `font-size:${P(120, 96)}px;color:${COL.gold}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('open1')) / Math.max(0.5, dur('open1') - 0.2))); n.textContent = Math.round(9483 * (1 - Math.pow(1 - a, 3))).toLocaleString('en-US'); } });
  set(num, S('open1') - 0.1, { o: 1 });
  const cap = el(`<i class="em" style="font-size:${P(24, 24)}px;color:#eef2f7;white-space:normal;display:block;width:${P(900, 700)}px;text-align:center">police officers and staff: surnames, jobs and workplaces put online by one spreadsheet</i>`, { u: 0, v: P(-0.2, 0.4), z: 30 });
  W(S('open2') + 0.3); fadeIn(cap, go(0.6), 0.6);
  const mis = el(`<div class="lbl" style="gap:20px"><span class="chip s-green hd" style="font-size:${P(18, 20)}px;text-decoration:line-through;color:#93a3b8">An attack</span><span class="chip f-gold hd" style="font-size:${P(18, 20)}px">A mistake</span></div>`, { u: 0, v: P(-2.0, -1.6), z: 30 });
  W(S('open3') + 0.2); fadeIn(mis, go(0.5), 0.5, { scale: 1.3 });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(54, 40)}px">The Hidden Sheet</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); [num, cap, mis].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. AN ORDINARY REQUEST (the map once, then the office)
  const niPin = pin(NI, COL.teal);
  W(S('req1') - 0.8); t = go(0.4); fadeOut(tc, t, 0.4);
  t = go(0.4); fadeOut(back, t, 0.4); fadeIn(niPin, t, 0.4);
  t = go(1.8); cam(t, 1.8, merc(-6.6, 54.7), P(9, 6));
  const st1 = X.hud(`<div class="col"><span class="hd" style="font-size:${P(22, 18)}px">Northern Ireland</span><span class="hd" style="font-size:${P(16, 13)}px;color:${COL.gold}">August 2023</span></div>`);
  fadeIn(st1, go(0.6), 0.6, { shift: [0, 0.2] });
  const secret = X.label(NI, `<span class="mlab" style="font-size:16px">🤫 Many officers keep their job secret</span>`, P('RIGHT', 'DOWN'), 's-teal');
  W(S('req1') + dur('req1') * 0.55); fadeIn(secret, go(0.5), 0.5);
  back = cover(1, 3);
  const form = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>🌐 a public website · request</div><div style="padding:18px 24px;display:flex;flex-direction:column;gap:10px;font:${P(19, 22)}px var(--ui);color:#1f2a37"><span class="hd" style="font-size:12px;color:#6b7785">3 August · to the police service (PSNI)</span><b>How many officers are there at each rank?</b></div>`,
    { u: 0, v: P(0.8, 1.6), w: P(8.0, 7.4), cls: 'bank', z: 31 });
  W(S('req2') - 0.2); t = go(0.6); [niPin, secret, st1].forEach(x => fadeOut(x, t, 0.4)); to(back, t, 0.6, { o: 1 }); fadeIn(form, t + 0.3, 0.5, { shift: [0, 0.15] });
  // the staff records office: big list -> small table
  const big = el(`<div class="col center" style="align-items:center;gap:8px"><span style="font-size:${P(64, 60)}px">🗂️</span><span class="ui" style="font-size:${P(18, 21)}px">big staff list<br>from the system</span></div>`, { u: P(-4.2, -2.0), v: P(-1.9, -2.6), cls: 'chip s-red', z: 31 });
  const arr = el(`<span style="font-size:40px">${K.rtl ? '←' : '→'}</span>`, { u: P(-2.3, 0), v: P(-1.9, -2.6), z: 31 });
  W(S('req4') + 0.2); t = go(0.8); fadeIn(big, t, 0.5, { scale: 0.85 }); fadeIn(arr, t + 0.4, 0.3);
  W(S('req4') + dur('req4') * 0.6); t = go(0.6); fadeOut(form, t, 0.4); if (K.portrait) { fadeOut(big, t, 0.3); fadeOut(arr, t, 0.3); } set(sheet, t, { tabs: 0, dots: 1 }); fadeIn(sheet, t, 0.5, { scale: 0.9 });

  // =====================================================================  3. THREE DOTS
  const d7 = X.hud(`<span class="hd" style="font-size:${P(18, 16)}px;color:${COL.gold}">7 August</span>`, 'UR');
  const second = side(`<span class="ui" style="font-size:${P(22, 24)}px">👤 A second person gets the file, to make it ready to send.</span>`);
  W(S('dots1') + 0.1); t = go(0.6); [big, arr].forEach(x => fadeOut(x, t, 0.4)); fadeIn(d7, t, 0.4); fadeIn(second, t + 0.2, 0.5);
  const tabsT = side(`<span class="ui" style="font-size:${P(22, 24)}px">📑 Tabs at the bottom are like pages in a notebook. They remove the tabs they can see.</span>`, P(-1.6, -1.2));
  W(S('dots2') + 0.2); fadeIn(tabsT, go(0.5), 0.5); to(sheet, S('dots2') + dur('dots2') * 0.7, 0.05, { tabs: 1 });
  const dotsT = side(`<span class="ui" style="font-size:${P(23, 25)}px;color:${COL.gold}">⋯ But one tab is hidden. All that shows is three small dots.</span>`, P(-3.0, -2.15));
  W(S('dots3') + 0.2); t = go(0.6); to(sheet, t, 0.05, { hl: 1 }); fadeIn(dotsT, t, 0.5);
  const called = el(`<span class="lbl ui" style="font-size:${P(22, 24)}px">☎️ Called away… back 5 or 10 minutes later</span>`, { u: 0, v: -VH / 2 + P(0.6, 0.9), cls: 'chip s-ice', z: 34 });
  W(S('dots4') + 0.2); fadeIn(called, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const dd = el(`<span class="chip hd" style="font-size:${P(30, 30)}px;background:#fde68a;color:#0a1220">⋯</span>`, { u: 0, v: P(-0.6, -0.6), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.8, -1.8), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 }); fadeIn(dd, t + 0.5, 0.4, { scale: 1.5 });
  W(S('turn') + dur('turn') * 0.6); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. HALF PAST TWO (minute by minute)
  W(S('pm1') - 0.5); t = go(0.45); [shade, qt, qs, dd, ring, second, tabsT, dotsT, called, d7].forEach(x => fadeOut(x, t, 0.45));
  const ck = clock(P(-4.3, 0), P(2.7, 5.5));
  const LOG = [['pm1', '7 Aug', 'Visible tabs deleted · file sent back'], ['pm2', '8 Aug', 'More people check it: only the part they can see'], ['pm3', '14:30', 'The answer goes online'],
    ['pm4', '', 'Behind the dots: the big list is still there'], ['alarm1', '16:10', 'Officers alert the service'], ['alarm2', '16:51', 'The website hides the file'], ['alarm3', '17:27', 'The file is deleted']];
  const lg = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>What happened, minute by minute</div><div class="lg" style="padding:8px 18px 12px"></div>`,
    { u: P(-3.4, 0), v: P(-0.6, 3.2), w: P(6.4, 7.6), cls: 'bank', z: 31, props: { n: 0 } });
  { const b = lg.node.querySelector('.lg'); let last = -1;
    lg.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      b.innerHTML = LOG.slice(Math.max(0, n - 5), n).map(([, m, s], i, a) => `<div style="display:flex;gap:12px;padding:7px 0;border-bottom:1px solid #eef1f4;font:${P(17, 20)}px/1.3 var(--ui);${i === a.length - 1 ? 'background:#fff7e0' : ''}"><b style="font-family:var(--hud);min-width:62px;color:#b45309">${m}</b><span>${s}</span></div>`).join(''); }; }
  W(S('pm1') + 0.2); t = go(0.5); to(sheet, t, 0.5, { u: P(3.4, 0), v: P(-0.2, -3.2), s: P(0.9, 0.85) }); fadeIn(lg, t, 0.5, { shift: [0, 0.15] });
  LOG.forEach(([id], i) => to(lg, S(id) + 0.2, 0.05, { n: i + 1 }));
  to(ck, S('pm3'), 0.05, { o: 1 });
  set(ck, S('pm3'), { m: 14 * 60 + 30, d: 8 });
  to(sheet, S('pm4') + dur('pm4') * 0.4, 0.8, { open: 1, hl: 0 });
  const what = el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;color:${COL.red}">Surnames · ranks · jobs · workplaces of every officer and staff member</span>`, { u: 0, v: -VH / 2 + P(0.5, 0.9), cls: 'chip s-red', z: 34, style: 'white-space:normal;width:' + P(1000, 700) + 'px' });
  W(S('pm5') + 0.1); fadeIn(what, go(0.5), 0.5, { shift: [0, 0.12] });
  to(ck, S('alarm1') + 0.2, 0.6, { m: 16 * 60 + 10 }); to(ck, S('alarm2') + 0.2, 0.6, { m: 16 * 60 + 51 }); to(ck, S('alarm3') + 0.2, 0.6, { m: 17 * 60 + 27 });
  W(S('alarm1')); fadeOut(what, go(0.3), 0.3);
  to(sheet, S('alarm3') + 0.4, 0.6, { o: 0 });
  const online = el(`<div class="col center" style="align-items:center;gap:6px"><span class="hd" style="font-size:${P(16, 20)}px">One report: public for almost</span><span class="num" style="font-size:${P(56, 56)}px;color:${COL.red}">2½ hours</span></div>`, { u: P(3.4, 0), v: P(-0.4, -3.4), z: 34 });
  W(S('alarm4') + 0.1); fadeIn(online, go(0.5), 0.5, { scale: 0.85 });

  // =====================================================================  6. AFTERWARDS
  W(S('after1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([ck, lg, online, sheet], t);
  const AF = [['after1', '⚠️', 'Six days later: police assume people who want to frighten officers have the file', 'r'], ['after2', '📞', 'More than 4,000 staff contact the police threat team', 'g'],
    ['after3', '🏠', 'One officer moves house. Others fear visiting family or their place of worship', 'g'], ['after4', '⚖️', 'The data protection office (ICO): a fine of £750,000', 'r'],
    ['after5', '📋', 'Outside experts: not one person’s mistake. The whole way of working was weak', 'b']];
  const aIt = AF.map(([id, ic, s, c], i) => el(`<span class="lbl ui" style="font-size:${P(20, 22)}px;white-space:normal;width:${P(1000, 700)}px;color:${c === 'r' ? COL.red : COL.ink}"><span style="font-size:30px">${ic}</span>${s}</span>`,
    { u: 0, v: P(2.6 - i * 1.25, 4.6 - i * 2.2), cls: 'chip ' + (c === 'r' ? 's-red' : 's-ice'), z: 31 }));
  aIt.forEach((x, i) => { W(S(AF[i][0]) + 0.2); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  7. THE CHECK (a spreadsheet holds more than you see)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt(aIt, t);
  set(sheet, t, { o: 1, u: 0, v: P(-0.4, -0.6), s: 1, open: 0, tabs: 0, dots: 1, hl: 0 });
  const more = el(line('A spreadsheet can hold more than you see.', COL.gold, P(34, 30)), { u: 0, v: P(3.3, 4.8), z: 31, style: 'white-space:normal;width:' + P(1100, 700) + 'px;text-align:center' });
  set(more, t, { o: 1 });
  const hidT = el(`<div class="lbl" style="gap:12px;flex-wrap:wrap;justify-content:center">${['hidden tabs', 'hidden rows', 'hidden columns'].map(s => `<span class="chip small f-red hd" style="font-size:${P(15, 18)}px">${s}</span>`).join('')}</div>`, { u: 0, v: P(2.4, 3.6), z: 31 });
  W(S('idea2') + 0.2); t = go(0.6); fadeIn(hidT, t, 0.5, { scale: 1.2 }); to(sheet, t + 0.3, 0.05, { hl: 1 });
  const each = el(`<i class="em" style="font-size:${P(21, 22)}px;color:#eef2f7">Each person checked the screen. No one opened what was behind the dots.</i>`, { u: 0, v: -VH / 2 + P(0.55, 0.9), z: 34, style: 'white-space:normal;width:' + P(1100, 700) + 'px;text-align:center' });
  W(S('idea3') + 0.2); fadeIn(each, go(0.5), 0.5);

  // =====================================================================  8. GO BACK (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([more, hidT, each], t);
  set(sheet, t, { u: P(2.6, 0), v: P(-0.1, -2.3), s: 1, open: 0, tabs: 1, dots: 1, hl: 0 });
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  set(imag, t, { o: 1 });
  const same = side(`<span class="ui" style="font-size:${P(22, 24)}px">7 August. The same file, the same dots, the same call.</span>`);
  set(same, t + 0.4, { o: 1 });
  const q = side(`<div class="bb me" style="font-size:${P(21, 23)}px">What is behind these three dots?</div>`, P(-1.5, -1.3));
  W(S('back3') + 0.2); to(sheet, go(0.3), 0.3, { hl: 1 });
  W(S('back4') - 0.1); fadeIn(q, go(0.5), 0.5, { shift: [0, 0.12] });
  const a = side(`<div class="bb them" style="font-size:${P(21, 23)}px">Let us open it. That is the whole staff list. It must not go out.</div>`, P(-2.9, -2.6));
  W(S('back5') + 0.2); t = go(0.6); to(sheet, t, 0.6, { open: 1, hl: 0 }); fadeIn(a, t + 0.3, 0.5, { shift: [0, 0.12] });
  const clean = el(`<div class="bk-bar">📊 answer-clean.xlsx</div><div style="padding:14px 18px;font:${P(17, 20)}px var(--ui);color:#1f2a37">${check('#15803d', 22)} only the small table · one tab</div>`, { u: P(2.6, 0), v: P(-3.3, -5.4), w: P(5.6, 6.6), cls: 'bank', z: 32 });
  W(S('back6') + 0.2); t = go(0.6); fadeIn(clean, t, 0.5, { shift: [0, 0.2] });

  // =====================================================================  9. THE IDEA BEHIND IT
  W(S('con1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([sheet, imag, same, q, a, clean], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(44, 36)}px">A data breach by mistake</div>` +
    `<div class="disp" style="font-size:${P(26, 24)}px;color:${COL.gold}">personal information sent where it should not go</div></div>`, { u: 0, v: P(2.0, 4.0), z: 30, style: 'white-space:normal;width:' + P(1100, 720) + 'px;text-align:center' });
  W(S('con2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const common = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">${['📧 Wrong address', '📎 Wrong attachment', '⋯ Hidden data in a file'].map(s => `<span class="chip s-ice ui" style="font-size:${P(20, 22)}px">${s}</span>`).join('')}</div>`, { u: 0, v: P(0.4, 1.6), z: 31 });
  W(S('con3') + 0.2); fadeIn(common, go(0.5), 0.5, { scale: 0.9 });
  const sp = el(`<span class="ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">📊 Spreadsheets can hide tabs, rows and columns you do not see.</span>`, { u: 0, v: P(-0.8, -0.4), z: 31 });
  W(S('con4') + 0.2); fadeIn(sp, go(0.5), 0.5);
  const law = el(`<div class="col center" style="align-items:center;gap:8px;white-space:normal;width:${P(1000, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px">The law · United Kingdom and European Union</span><span class="ui" style="font-size:${P(22, 24)}px">A serious leak of personal data must be reported within <b style="color:${COL.gold}">72 hours</b></span></div>`, { u: 0, v: P(-2.4, -2.6), cls: 'chip s-gold', z: 31 });
  W(S('con5') + 0.2); fadeIn(law, go(0.5), 0.5, { scale: 0.9 });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">${['🗂️ Made from a bigger system', '⋯ A hidden tab', '⏱️ A rush to send'].map(s => `<span class="chip small f-red hd" style="font-size:${P(16, 20)}px">${s}</span>`).join('')}</div>`, { u: 0, v: P(1.6, 2.8), z: 32 });
  W(S('con6')); t = go(0.5); [name, common, sp, law].forEach(x => fadeOut(x, t, 0.4)); fadeIn(signs, t + 0.2, 0.5, { scale: 1.2 });
  const DEF = [['con7', '🔍 Before you send, look for anything hidden'], ['con8', '📄 Better: copy only the answer into a new, clean file'], ['con9', '👥 A second person checks the file itself, not only the screen'], ['con10', '📣 Sent by mistake? Tell someone at once']];
  const dIt = DEF.map(([id, s], i) => el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(900, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(0.3 - i * 1.0, 0.8 - i * 1.4), cls: 'chip s-green', z: 32 }));
  dIt.forEach((x, i) => { W(S(DEF[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  10. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, signs, ...dIt], t);
  const C = [['close2', '🔍 Before a file leaves the office, stop. Look for hidden tabs, rows and columns.'], ['close3', '📄 Or copy only the answer into a new file.'], ['close4', '📣 One goes out by mistake? Tell your boss at once.']];
  const cIt = C.map(([id, s], i) => el(`<span class="ui" style="font-size:${P(24, 24)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">${s}</span>`, { u: 0, v: P(2.4 - i * 1.1, 3.8 - i * 1.6), z: 30 }));
  cIt.forEach((x, i) => { W(S(C[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const dc5 = dur('close5');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(1.1, 1.2) - j * P(1.0, 1.1), cls: 'disp', z: 31, style: `font-size:${P(41, 36)}px;color:${c}` }));
  W(S('close5') - 0.3); t = go(0.4); cIt.forEach(x => fadeOut(x, t, 0.4));
  words.forEach((w, j) => { W(S('close5') + dc5 * j / 3); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close5') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">The Hidden Sheet</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Sources: ICO news releases, 23 May and 3 October 2024; independent review "Protecting From Within", December 2023. Concept: UK and EU GDPR, Article 33.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The spreadsheet and website are rebuilt; no real names are shown. The ending is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); words.forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
