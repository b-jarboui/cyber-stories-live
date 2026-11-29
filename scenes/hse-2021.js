// hse-2021 "Eight Quiet Weeks". Facts: lessons/hse-2021/facts.md (PwC independent post-incident review for the HSE Board, Dec 2021; HSE statements).
// Rule 14: illustrated scenes (web/art/hse-2021/scNN.png) fill the frame with a slow push-in or pan; the story's objects
// (the email, the calendar page, the hospitals, the clock, the review) sit on top as ONE big object at a time, beside the people.
// Whole-lesson standard: no lists, object text 4%+ of the frame height, captions 6%+, no card over a face, no footnotes.
// Phone (9:16): the same picture cropped onto the person or the screen (focus fx), never letterboxed. The previous version: lessons/hse-2021/hse-2021.before-scenes.js
import { arDate } from '../arabic.js';
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, U, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, cover, dip } = K;
  const X = kit(K), { check, cross } = X;
  const IE = merc(-7.6, 53.3);
  cam(0, 0, IE, 3.5);
  const back = cover(1, 2); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const FW = VW * U;
  const TXT = '#F6F8FB', GOLD = COL.gold, RED = COL.red, MINT = COL.green, INK = '#1d2a40';
  const CAP = P(52, 86), OT = P(36, 58), BIG = P(46, 68);          // caption 6%+ of the frame height, object text 4%+
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="font-family:var(--ui);font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: 60, ...o }); };
  const MN = ['January', 'February', 'March', 'April', 'May'];
  const dt = (m, d) => K.rtl ? arDate(new Date(Date.UTC(2021, m, d))) : `${d} ${MN[m]}`;

  // captions: one at a time, on a soft dark band at the bottom
  const band = (inner, maxW) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.82);border-radius:${CAP * 0.34}px;padding:${CAP * 0.24}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.28}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.1}px`) : ''}${tx(s, o.size || CAP, c, 800)}`, P(0.9, 0.95) * FW),
    [50, P(96, 96.5)], { anchor: 'b', z: 80 });

  // overlays: the old ones leave (0.2 s), the new ones come in
  let cur = [];
  function shot(t, list, { d = 0.3, scale = 0.97 } = {}) {
    for (const it of cur) if (!list.includes(it)) fadeOut(it, t, 0.2);
    for (const it of list) if (!cur.includes(it)) fadeIn(it, t + 0.2, d, scale ? { scale } : {});
    cur = list;
  }
  const add = (t, it) => { if (!cur.includes(it)) { fadeIn(it, t, 0.3, { scale: 0.97 }); cur = [...cur, it]; } return it; };
  const drop = (t, it) => { fadeOut(it, t, 0.2); cur = cur.filter(x => x !== it); };
  const swap = (t, a, b) => { drop(t, a); add(t + 0.22, b); };

  // ------------------------------------------------------------ the pictures: full frame, slow push-in or pan through props zm (zoom), fx/fy (focus)
  const IA = 1672 / 941;
  let pz = 5, curPic = null;
  function pic(n, init) {
    const PW = VW * U, PH = VH * U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:${COL.navy}"><img src="${K.art}hse-2021/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(PW, PH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(PW - iw, PW / 2 - st.fx * iw)), y = Math.min(0, Math.max(PH - ih, PH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  function scene(t, it, d = 0.5) { fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }
  const unpic = t => { if (curPic) set(curPic, t, { o: 0 }); curPic = null; };
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');
  // a cut through a short dark curtain; things after it appear at t
  const cut = t => { dip(t); return t; };
  // no frame is text on plain navy: between the full scenes, the lesson's pictures stay behind, cropped onto the screens,
  // desks and windows (never a face), slowly moving and dimmed so the big objects on top read clearly
  const dimmer = cover(1, 50);
  const dimOn = (t0, o = 0.62) => set(dimmer, t0, { o }), dimOff = t0 => to(dimmer, t0, 0.4, { o: 0 });
  const CROP = {   // [from, to] for laptop and phone
    scr1: [P({ zm: 1.75, fx: 0.74, fy: 0.5 }, { zm: 1.15, fx: 0.76, fy: 0.5 }), P({ zm: 1.9, fx: 0.72, fy: 0.46 }, { zm: 1.25, fx: 0.74, fy: 0.46 })],
    scr2: [P({ zm: 1.75, fx: 0.72, fy: 0.52 }, { zm: 1.15, fx: 0.76, fy: 0.52 }), P({ zm: 1.95, fx: 0.74, fy: 0.5 }, { zm: 1.3, fx: 0.74, fy: 0.5 })],
    desk3: [P({ zm: 1.75, fx: 0.8, fy: 0.66 }, { zm: 1.15, fx: 0.82, fy: 0.6 }), P({ zm: 1.9, fx: 0.76, fy: 0.68 }, { zm: 1.25, fx: 0.8, fy: 0.6 })],
    win: [P({ zm: 2.6, fx: 0.63, fy: 0.3 }, { zm: 1.35, fx: 0.62, fy: 0.3 }), P({ zm: 2.85, fx: 0.64, fy: 0.32 }, { zm: 1.15, fx: 0.64, fy: 0.32 })],
  };
  const bg = (t0, n, crop, d) => { const [a, b] = CROP[crop]; const it = scene(t0, pic(n, a), 0); drift(it, t0, d, b); return it; };

  // ------------------------------------------------------------ the story's objects (each one big and readable)
  // eight weeks: eight boxes that fill (k) and turn red (red)
  const WB = P(100, 76);
  const weeksRow = xy => {
    const it = put(`<div style="display:flex;gap:${P(14, 12)}px">${Array.from({ length: 8 }, () => `<i style="display:block;width:${WB}px;height:${WB}px;border-radius:${WB * 0.16}px;border:${P(4, 5)}px solid ${GOLD};box-sizing:border-box"></i>`).join('')}</div>`, xy, { props: { k: 0, red: 0 } });
    const bx = [...it.node.querySelectorAll('i')];
    it.fn = (t, st) => bx.forEach((b, i) => { b.style.background = i < st.k ? (st.red > 0.5 ? RED : 'rgba(251,191,36,.45)') : 'transparent'; b.style.borderColor = st.red > 0.5 && i < st.k ? RED : GOLD; });
    return it;
  };
  // the 54 big hospitals: squares; red = locked, gold = services cancelled
  const hosp = (xy, w) => put(`<div style="display:grid;grid-template-columns:repeat(9,1fr);gap:${P(8, 8)}px;width:${w}px;padding:${P(18, 22)}px;background:rgba(8,14,26,.82);border-radius:${P(20, 26)}px;box-shadow:0 14px 40px rgba(0,0,0,.45)"></div>`, xy,
    { props: { red: 0, gold: 0 }, fn: (tt, st, n) => { const g = n.firstChild; const r = Math.round(st.red), y = Math.round(st.gold); const k = r + '|' + y; if (g.dataset.k === k) return; g.dataset.k = k;
      g.innerHTML = Array.from({ length: 54 }, (_, i) => `<i style="display:block;aspect-ratio:1;border-radius:${P(8, 8)}px;background:${i < r ? RED : i < r + y ? GOLD : '#2a3b57'}"></i>`).join(''); } });
  // one big icon
  const icon = (s, xy, px = P(170, 230)) => put(`<div style="font-size:${px}px;line-height:1">${s}</div>`, xy);
  // a big number with its unit
  const bigNum = (s, xy, c = GOLD) => put(`<div class="num" style="font-size:${P(130, 124)}px;line-height:1;color:${c};white-space:nowrap">${s}</div>`, xy);
  // a white card (email, quote, report): title bar + body
  const card = (title, body, w, xy, o = {}) => put(`<div style="position:relative;width:${w}px;background:#fff;border-radius:${OT * 0.4}px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.55);white-space:normal">
      <div style="background:${o.bar || '#2f4a68'};padding:${OT * 0.32}px ${OT * 0.55}px">${tx(title, OT, '#fff', 800)}</div>
      <div class="bd" style="padding:${OT * 0.55}px;display:flex;flex-direction:column;gap:${OT * 0.4}px">${body}</div>${o.extra || ''}</div>`, xy, o.props ? { props: o.props } : {});
  const MAILW = P(560, 720), MAILXY = P([73, 40], [50, 42]);
  const mailCard = (props = {}) => {
    const it = card('Inbox', tx('Unknown sender', OT, '#5b6675', 700) + tx('Please see the attached file', OT * 1.12, INK, 800) +
      `<div style="display:flex;align-items:center;gap:${OT * 0.4}px;background:#eef2f6;border:3px solid #cfd6df;border-radius:${OT * 0.3}px;padding:${OT * 0.3}px ${OT * 0.4}px"><span style="background:#166534;color:#fff;border-radius:${OT * 0.2}px;padding:${OT * 0.1}px ${OT * 0.3}px;font:800 ${OT}px var(--ui)">XLS</span>${tx('Excel file', OT, INK, 700)}</div>`,
      MAILW, MAILXY, { props: { fk: 0, op: 0, ...props },
        extra: `<div class="fk" style="position:absolute;right:${OT * 0.4}px;top:${OT * 0.12}px;transform:rotate(-8deg);border:${P(5, 7)}px solid ${RED};color:${RED};background:#fff;border-radius:${OT * 0.25}px;padding:${OT * 0.1}px ${OT * 0.4}px;font:800 ${OT * 1.2}px var(--ui);letter-spacing:.06em">FAKE</div>` });
    const fk = it.node.querySelector('.fk');
    it.fn = (t, st) => { fk.style.opacity = st.fk; };
    return it;
  };

  // ============================================================== THE NUMBER  open1-open4
  // behind the opening and the place: the window of the worker's office, the health-service building outside (sc01, no face), dimmed
  bg(0, '01', 'win', S('mail1') - 0.6); dimOn(0, 0.6);
  const bigT = put(`<div class="disp" style="font-size:${P(120, 104)}px;color:${GOLD};white-space:nowrap">Eight weeks.</div>`, P([50, 34], [50, 36]));
  const wk0 = weeksRow(P([50, 58], [50, 50]));
  shot(S('open1') - 0.3, [bigT, wk0]); to(wk0, S('open1'), Math.max(1, dur('open1') + 0.8), { k: 8 }, 'linear');
  shot(S('open2') + 0.1, [bigT, wk0, cap("Criminals hid inside Ireland's health service")]);
  const hg1 = hosp(P([50, 40], [50, 38]), P(560, 680));
  shot(S('open3') - 0.2, [hg1, cap('One Friday, hospitals lost their computers', RED)]);
  to(hg1, F('open3', 0.4), dur('open3') * 0.6, { red: 54 }, 'linear');
  const title = put(`<div style="display:flex;flex-direction:column;align-items:center;gap:${P(24, 30)}px;text-align:center"><span class="chip f-gold hd" style="font-size:${OT}px">A true story</span>` +
    `<div class="disp" style="font-size:${P(84, 96)}px;line-height:1.1;white-space:normal;width:${P(1100, 720)}px">Eight Quiet Weeks</div><div style="width:${P(300, 360)}px;height:5px;background:${GOLD}"></div></div>`, [50, 50]);
  shot(S('open4') - 0.3, [title], { d: 0.9 });

  // ============================================================== AN ORDINARY MARCH  place1-place2 (the window lightens: an ordinary day)
  let t = S('place1') - 0.9;
  shot(t, []); to(dimmer, t, 1.2, { o: 0.4 });
  shot(S('place1') - 0.1, [cap(K.rtl ? arDate(new Date(Date.UTC(2021, 2, 1))) : 'Ireland, March 2021', GOLD)]);
  shot(S('place2') - 0.1, [cap('The HSE: 5 million people, 54 big hospitals')]);

  // ============================================================== THE EMAIL  mail1-mail4 (sc01: the worker at her desk)
  // laptop: the whole office, the email card over the monitor; phone: first the screen, then her face when she opens it
  const s01 = scene(S('mail1') - 0.6, pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.74, fy: 0.5 })), 0.6);
  dimOff(S('mail1') - 0.6);
  drift(s01, S('mail1'), S('mail4') - S('mail1'), P({ zm: 1.06, fx: 0.56, fy: 0.45 }, { zm: 1.04, fx: 0.74, fy: 0.5 }));
  const m1 = mailCard();
  shot(S('mail1') - 0.1, [cap(`${dt(2, 16)}: an email arrives`, GOLD)]);
  add(S('mail1') + 0.6, m1);
  set(m1, F('mail2', 0.2), { fk: 1 });
  const cFake = cap('A fake email, with an Excel file', RED);
  shot(S('mail2') - 0.1, [m1, cFake]);
  const cDec = cap('Since December: 4 fake emails like it'), cNot = cap('Nothing happened.');
  shot(S('mail3') - 0.1, [m1, cDec]); swap(F('mail3', 0.6), cDec, cNot);
  // she opens it: the card leaves her screen, the camera pushes in on her (phone: pans to her face)
  move(s01, S('mail4') - 0.3, 1.4, P({ zm: 1.14, fx: 0.5, fy: 0.42 }, { zm: 1.06, fx: 0.38, fy: 0.42 }));
  const opened = put(`<span class="chip f-red ui" style="font-size:${OT * 1.1}px;font-weight:800">🖱️ Opened</span>`, P([78, 50], [50, 66]));
  shot(S('mail4') - 0.1, [cap(`${dt(2, 18)}: the worker opens the file`, RED)]);
  add(F('mail4', 0.35), opened);
  shot(S('wk1') - 0.1, [cap('The file hides harmful software', RED)]);

  // ============================================================== THE CALENDAR  wk1-wk6 (one big page that turns)
  t = cut(F('wk1', 0.5));
  bg(t, '01', 'scr1', S('wk7') - t); dimOn(t, 0.55);
  dimOff(S('wk7') - 0.5);
  const PG = P([390, 440], [580, 660]);
  const page = put(`<div style="width:${PG[0]}px;height:${PG[1]}px;background:#F2EBDD;border-radius:${OT * 0.45}px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.55)">
      <div class="hb" style="height:24%;display:grid;place-items:center"><div class="mo" style="font:800 ${OT * 1.1}px/1 var(--ui);color:#fff"></div></div>
      <div style="height:76%;display:grid;place-items:center"><div class="dn" style="font:800 ${P(240, 330)}px/1 var(--ui);color:${INK}"></div></div></div>`,
    P([50, 50], [50, 44]), { props: { d: 77, mk: 1 } });
  {
    const hb = page.node.querySelector('.hb'), mo = page.node.querySelector('.mo'), dn = page.node.querySelector('.dn'); let key = '';
    page.fn = (tt, st) => { const d = Math.round(st.d), mk = Math.round(st.mk), k = d + '|' + mk; if (k === key) return; key = k;
      const D = new Date(Date.UTC(2021, 0, d));
      mo.textContent = K.rtl ? new Intl.DateTimeFormat('ar-EG-u-ca-gregory-nu-arab', { month: 'long', timeZone: 'UTC' }).format(D) : MN[D.getUTCMonth()];
      dn.textContent = K.rtl ? new Intl.NumberFormat('ar-EG').format(D.getUTCDate()) : D.getUTCDate();
      hb.style.background = mk === 1 ? '#c0392b' : mk === 2 ? '#b7791f' : '#3b4a63'; };
  }
  const wk1 = weeksRow(P([50, 12], [50, 11]));
  set(wk1, t, { k: 1 });
  shot(t, [page, wk1, cap('The computer is infected.', RED)], { d: 0.01, scale: 0 });
  // the page turns to each warning in time with the narration (day of the year: 18 Mar = 77 .. 12 May = 132)
  const turnTo = (t0, d, mk) => { set(page, t0, { mk: 0 }); to(page, t0, 1.2, { d }, 'linear'); set(page, t0 + 1.2, { mk }); to(page, t0, 0.15, { s: 0.95 }); to(page, t0 + 1.2, 0.25, { s: 1 }, 'out');
    to(wk1, t0, 1.2, { k: Math.floor((d - 77) / 7) + 1 }, 'linear'); };
  turnTo(S('wk2') + 0.1, 90, 2);
  shot(S('wk2') - 0.1, [page, wk1, cap('The antivirus raises a warning', GOLD)]);
  shot(S('wk3') - 0.1, [page, wk1, cap('But nobody properly looks into it.', RED)]);
  turnTo(S('wk4') + 0.1, 127, 2);
  const cSix = cap('Six central computers warn', GOLD), cAgain = cap('Again, nobody acts properly.', RED);
  shot(S('wk4') - 0.1, [page, wk1, cSix]); swap(F('wk4', 0.55), cSix, cAgain);
  turnTo(S('wk5') + 0.1, 130, 2);
  const cAsk = cap('A hospital asks: should we worry?', GOLD), cLow = cap('The answer: “the risk is low”');
  shot(S('wk5') - 0.1, [page, wk1, cAsk]); swap(F('wk5', 0.55), cAsk, cLow);
  turnTo(S('wk6') + 0.1, 132, 2);
  shot(S('wk6') - 0.1, [page, wk1, cap('Software company: “threat not handled”', GOLD)]);

  // ============================================================== THAT EVENING  wk7-wk9 (sc02: the man at his computer, warning on screen)
  const s02 = scene(S('wk7') - 0.5, pic('02', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.74, fy: 0.5 })));
  drift(s02, S('wk7'), dur('wk7'), P({ zm: 1.06, fx: 0.56, fy: 0.45 }, { zm: 1.04, fx: 0.74, fy: 0.5 }));
  const quote = card(`🏥 A hospital, ${dt(4, 12)}`, tx('“Our network was broken into. It seems to come from you.”', OT * 1.12, INK, 800), MAILW, MAILXY, { bar: '#7a5a12' });
  shot(S('wk7') - 0.1, [cap('That evening, a hospital warns the HSE', GOLD)]);
  add(F('wk7', 0.3), quote);
  move(s02, S('wk8') - 0.3, 1.4, P({ zm: 1.14, fx: 0.42, fy: 0.4 }, { zm: 1.06, fx: 0.38, fy: 0.42 }));
  shot(S('wk8') - 0.1, [cap('The HSE wrongly blames the hospital', RED)]);
  shot(S('wk9') - 0.1, [cap('No outside experts are called.', RED)]);

  // ============================================================== YOUR TURN (over the worried man)
  const shade = cover(1, 90);
  const qt = put(`<div class="disp" style="font-size:${P(64, 80)}px;white-space:normal;width:${P(1100, 720)}px;text-align:center">What would you do?</div>`, P([50, 44], [50, 42]), { z: 95 });
  const qs = put(`<span class="chip f-red hd" style="font-size:${P(40, 64)}px;border-radius:12px">Stop</span>`, P([50, 26], [50, 28]), { z: 95 });
  const C0 = 2 * Math.PI * 38;
  const ring = put(`<svg width="${P(110, 140)}" height="${P(110, 140)}" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    P([50, 66], [50, 60]), { z: 95, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  t = S('turn'); shot(t - 0.1, []); to(shade, t, 0.5, { o: 0.78 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  fadeIn(qt, F('turn', 0.6), 0.9, { shift: [0, -0.1] });
  t = E('turn') + 0.2; set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // ============================================================== FRIDAY MORNING  f1-f4 (the clock and the hospitals)
  t = cut(S('f1') - 0.4);
  [shade, qt, qs, ring].forEach(x => set(x, t, { o: 0 }));
  bg(t, '03', 'desk3', S('f5') - t); dimOn(t, 0.62); dimOff(S('f5') - 0.5);
  const ck = put('', P([24, 42], [50, 15]), { props: { m: 60 }, fn: (tt, st, n) => { const m = Math.round(st.m);
    n.innerHTML = `<div style="display:flex;flex-direction:column;align-items:center;gap:${OT * 0.2}px">${tx(K.rtl ? arDate(new Date(Date.UTC(2021, 4, 14))) : 'Friday 14 May', OT, COL.muted, 700)}<span class="num" style="font-size:${P(120, 150)}px;line-height:1">${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}</span></div>`; } });
  const hg2 = hosp(P([66, 42], [50, 48]), P(560, 680));
  shot(t, [ck, hg2, cap('The attacker starts ransomware', RED)], { d: 0.01, scale: 0 });
  to(hg2, S('f1') + 0.6, dur('f1') + dur('f2'), { red: 54 }, 'linear');
  const cLock = cap('Ransomware locks the files'), cUse = cap('Nobody can use them.', RED);
  shot(S('f2') - 0.1, [ck, hg2, cLock]); swap(F('f2', 0.55), cLock, cUse);
  to(ck, S('f3') + 0.1, 0.6, { m: 170 });
  shot(S('f3') - 0.1, [ck, hg2, cap('Hospitals call the help desk: systems down', GOLD)]);
  const IC = P(130, 160);
  const offIc = put(`<div style="display:flex;gap:${P(50, 60)}px">${['📧', '☎️'].map(s => `<span style="position:relative;display:block;font-size:${IC}px;line-height:1">${s}<span style="position:absolute;inset:0;display:grid;place-items:center">${cross(RED, IC * 0.95)}</span></span>`).join('')}</div>`, P([66, 42], [50, 48]));
  const cOff = cap('The HSE switches off its systems', RED), cNo = cap('No email. No phones.', RED);
  shot(S('f4') - 0.1, [ck, offIc, cOff]); swap(F('f4', 0.55), cOff, cNo);

  // ============================================================== PEN AND PAPER  f5-f6 (sc03: two hospital staff, the computer dark)
  const s03 = scene(S('f5') - 0.5, pic('03', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.34, fy: 0.5 })));
  drift(s03, S('f5'), E('f6') - S('f5') + 0.4, P({ zm: 1.1, fx: 0.46, fy: 0.42 }, { zm: 1.02, fx: 0.6, fy: 0.45 }));
  shot(S('f5') - 0.2, [cap('Staff go back to pen and paper', GOLD)]);
  const c31 = cap('31 of 54 hospitals cancel some services', GOLD), cRad = cap('Cancer radiation treatment stops at 5 centres', RED);
  shot(S('f6') - 0.1, [c31]); swap(F('f6', 0.5), c31, cRad);

  // ============================================================== MEANWHILE  c1-c2 (the Department of Health)
  t = cut(S('c1') - 0.3);
  bg(t, '02', 'scr2', S('e1') - t); dimOn(t, 0.55);
  const DW = P(900, 720);
  const doh = card('Meanwhile: the Department of Health', '', DW, P([50, 42], [50, 42]), { bar: '#1f6f54', props: { k: 0 } });
  {
    const bd = doh.node.querySelector('.bd'); let key = -1;
    doh.fn = (tt, st) => { const k = Math.round(st.k); if (k === key) return; key = k;
      bd.innerHTML = k ? `<div style="display:flex;align-items:center;gap:${OT * 0.5}px">${check('#15803d', BIG * 1.2)}${tx('Most of its systems were saved', BIG, '#15803d', 800)}</div>`
        : tx(`Warned on ${dt(4, 13)}, it called the country's cyber experts the same day`, BIG, INK, 800); };
  }
  shot(t, [doh], { d: 0.01, scale: 0 });
  set(doh, F('c1', 0.5), { k: 0 }); set(doh, S('c2'), { k: 1 });
  to(doh, S('c2'), 0.15, { s: 0.95 }); to(doh, S('c2') + 0.15, 0.25, { s: 1 }, 'out');

  // ============================================================== HOW IT ENDED  e1-e3 (one number at a time)
  t = cut(S('e1') - 0.3);
  bg(t, '03', 'desk3', S('t1') - t); set(dimmer, t, { o: 0.62 });
  const NXY = P([50, 40], [50, 38]);
  const n20 = bigNum('$20 million', NXY), n4 = bigNum('4+ months', NXY), n51 = bigNum('€51 million', NXY, RED);
  const cDem = cap('One report: almost this was demanded'), cPay = cap('The HSE did not pay.', MINT);
  shot(t, [n20, cDem]); swap(F('e1', 0.6), cDem, cPay);
  shot(S('e2') - 0.1, [n4, cap('Getting back to normal took this long')]);
  const cSpent = cap('Spent on the attack, in 2021 alone'), cFull = cap('The full cost is not known.', GOLD);
  shot(S('e3') - 0.1, [n51, cSpent]); swap(F('e3', 0.55), cSpent, cFull);

  // ============================================================== THE REVIEW  t1-t3 (one weak point at a time)
  t = cut(S('t1') - 0.3);
  bg(t, '04', 'scr1', S('t3') - t); bg(S('t3') - 0.4, '02', 'scr2', S('b1') - S('t3') + 0.4);
  const rev = card(`Independent review · ${K.rtl ? arDate(new Date(Date.UTC(2021, 11, 1))) : 'December 2021'}`, '', DW, P([50, 40], [50, 40]), { props: { k: 0 } });
  {
    const bd = rev.node.querySelector('.bd'); let key = -1;
    const RV = ['What happened after the file was opened', '🧑‍💻 Too little cyber expertise', '🚨 No clear plan for warnings'];
    rev.fn = (tt, st) => { const k = Math.round(st.k); if (k === key) return; key = k;
      bd.innerHTML = (k ? tx('Weak point', OT, '#b45309', 800) : tx('It looked mostly at', OT, '#5b6675', 700)) + tx(RV[k], BIG * 1.05, k ? '#b91c1c' : INK, 800); };
  }
  shot(t, [rev, cap('An independent review')]);
  set(rev, S('t2') + 0.3, { k: 1 }); set(rev, F('t2', 0.6), { k: 2 });
  [S('t2') + 0.3, F('t2', 0.6)].forEach(x => { to(rev, x - 0.15, 0.15, { s: 0.95 }); to(rev, x, 0.25, { s: 1 }, 'out'); });
  shot(S('t2') - 0.1, [rev, cap('It named the weak points')]);
  const sumT = put(`<div class="disp" style="font-size:${P(64, 78)}px;color:${GOLD};white-space:normal;width:${P(1100, 720)}px;text-align:center;line-height:1.15">Eight weeks of missed warnings</div>`, P([50, 26], [50, 24]));
  const wkR = weeksRow(P([50, 54], [50, 48]));
  set(wkR, S('t3') - 0.1, { k: 8, red: 1 });
  shot(S('t3') - 0.1, [sumT, wkR, cap('One opened file, a whole health service hit', RED)]);

  // ============================================================== GO BACK (imagined)  b1-b4
  t = cut(S('b1') - 0.3);
  set(dimmer, t, { o: 0 });
  const imag = put(`<span class="chip f-green hd" style="font-size:${OT}px">Imagine</span>`, [2.5, P(4, 3)], { anchor: 'tl', z: 85 });
  set(imag, t, { o: 1 }); fadeOut(imag, E('b4') + 0.8, 0.3);
  const s01b = scene(t, pic('01', P({ zm: 1.04, fx: 0.52, fy: 0.46 }, { zm: 1, fx: 0.74, fy: 0.5 })), 0);
  drift(s01b, t, S('b2') - t, P({ zm: 1.1, fx: 0.55, fy: 0.44 }, { zm: 1.04, fx: 0.74, fy: 0.5 }));
  const m2 = mailCard({ fk: 1 });
  shot(t, [m2, cap(`Back to ${dt(2, 16)}`, GOLD)]);
  // sc04: the same worker on the desk phone to the security team, the email still on screen
  const s04 = scene(S('b2') - 0.4, pic('04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.38, fy: 0.5 })));
  drift(s04, S('b2'), dur('b2') + 0.4, P({ zm: 1.1, fx: 0.42, fy: 0.42 }, { zm: 1.06, fx: 0.4, fy: 0.42 }));
  const cStops = cap('This time she stops and thinks', MINT), cTells = cap('She tells the security team first', MINT);
  shot(S('b2') - 0.1, [cStops]); swap(F('b2', 0.45), cStops, cTells);
  const s02b = scene(S('b3') - 0.4, pic('02', P({ zm: 1.04, fx: 0.52, fy: 0.46 }, { zm: 1, fx: 0.4, fy: 0.5 })));
  drift(s02b, S('b3'), E('b4') - S('b3') + 0.6, P({ zm: 1.12, fx: 0.45, fy: 0.42 }, { zm: 1.06, fx: 0.38, fy: 0.42 }));
  shot(S('b3') - 0.1, [cap(`${dt(4, 13)}: a hospital warns again`, GOLD)]);
  const cTell = cap('Someone tells the security team…', MINT), cKeep = cap('…and keeps telling until someone acts.', MINT);
  shot(S('b4') - 0.1, [cTell]); swap(F('b4', 0.45), cTell, cKeep);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea12 (one idea at a time)
  t = cut(S('idea1') - 0.5);
  bg(t, '01', 'scr1', S('idea3') - t); dimOn(t);
  const kick = put(`<div style="display:flex;flex-direction:column;align-items:center;gap:${P(20, 26)}px"><span class="chip f-gold hd" style="font-size:${OT}px">The idea behind it</span><div style="width:${P(300, 360)}px;height:5px;background:${GOLD}"></div></div>`, [50, 46]);
  shot(t, [kick]);
  const name = put(`<div style="display:flex;flex-direction:column;align-items:center;gap:${P(22, 28)}px;text-align:center;white-space:normal;width:${P(1100, 720)}px"><div class="disp" style="font-size:${P(96, 104)}px;line-height:1">Ransomware</div>` +
    `<div class="disp" style="font-size:${BIG}px;color:${GOLD};line-height:1.15">locks the files, then asks for money</div></div>`, [50, 44]);
  shot(S('idea2') - 0.1, [name]);
  // it starts small (sc01: one email, one file, one click)
  const s01c = scene(S('idea3') - 0.4, pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.6, fy: 0.5 })));
  drift(s01c, S('idea3'), dur('idea3') + 0.4, P({ zm: 1.1, fx: 0.62, fy: 0.5 }, { zm: 1.04, fx: 0.7, fy: 0.5 }));
  dimOff(S('idea3') - 0.4);
  shot(S('idea3') - 0.1, [cap('It starts small: one email, one file, one click', GOLD)]);
  t = cut(S('idea4') - 0.25);
  bg(t, '02', 'scr2', S('idea5') - t + 0.5); dimOn(t);
  bg(S('idea5') - 0.4, '03', 'desk3', dur('idea5') + 0.9);
  bg(S('idea6') - 0.4, '04', 'scr1', dur('idea6') + 0.9);
  bg(S('idea7') - 0.4, '04', 'scr2', dur('idea7') + 0.9);
  bg(S('idea8') - 0.4, '01', 'scr1', dur('idea8') + 0.9);
  bg(S('idea9') - 0.4, '02', 'scr2', dur('idea9') + 0.9);
  dimOff(S('idea10') - 0.4);
  const wkI = weeksRow(P([50, 40], [50, 40]));
  to(wkI, t + 0.3, dur('idea4'), { k: 8 }, 'linear');
  const cHide = cap('The attacker hides, sometimes for weeks'), cSpread = cap('…and quietly spreads to more computers', GOLD);
  shot(t, [wkI, cHide]); swap(F('idea4', 0.5), cHide, cSpread);
  const hg3 = hosp(P([50, 38], [50, 38]), P(560, 680));
  to(hg3, F('idea5', 0.1), 0.8, { red: 54 }, 'linear');
  const cAll = cap('Then everything is locked at once', RED), cRans = cap('A ransom is asked: a payment to unlock it', GOLD);
  shot(S('idea5') - 0.1, [hg3, cAll]); swap(F('idea5', 0.5), cAll, cRans);
  const icSteal = icon('📤', P([50, 38], [50, 38]));
  const cCopy = cap('Many groups also steal copies of the files'), cPub = cap('…and threaten to publish them', RED);
  shot(S('idea6') - 0.1, [icSteal, cCopy]); swap(F('idea6', 0.5), cCopy, cPub);
  const fbi = put(`<div style="display:flex;flex-direction:column;align-items:center;gap:${P(22, 30)}px;text-align:center;white-space:normal;width:${P(1000, 720)}px"><div style="font-size:${P(130, 170)}px;line-height:1">🏥</div>` +
    `<span class="chip f-gold hd" style="font-size:${OT}px">FBI · 2024</span><div class="disp" style="font-size:${BIG}px;line-height:1.15">Health care reported the most ransomware of all vital services</div></div>`, [50, 45]);
  shot(S('idea7') - 0.1, [fbi]);
  // the warning signs, one at a time
  const SG = [['📧', 'An email you did not expect'], ['📎', 'A file to open'], ['⚠️', 'A button: “Enable content”'], ['🚨', 'Security warnings about strange tools']];
  const sgI = SG.map(([s]) => icon(s, P([50, 36], [50, 38])));
  const sgC = SG.map(([, s]) => cap(s, TXT, { pre: 'Warning sign' }));
  [S('idea8') - 0.1, F('idea8', 0.42), F('idea8', 0.7), S('idea9') - 0.1].forEach((x, i) => shot(x, [sgI[i], sgC[i]]));
  // the defence, each one on its own scene
  const s04b = scene(S('idea10') - 0.4, pic('04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.38, fy: 0.5 })));
  drift(s04b, S('idea10'), dur('idea10') + 0.4, P({ zm: 1.08, fx: 0.46, fy: 0.44 }, { zm: 1.04, fx: 0.4, fy: 0.44 }));
  shot(S('idea10') - 0.1, [cap('Did not expect the file? Ask first.', MINT, { pre: 'The defence' })]);
  const s02c = scene(S('idea11') - 0.4, pic('02', P({ zm: 1, fx: 0.6, fy: 0.5 }, { zm: 1, fx: 0.74, fy: 0.5 })));
  drift(s02c, S('idea11'), dur('idea11') + 0.4, P({ zm: 1.08, fx: 0.62, fy: 0.46 }, { zm: 1.04, fx: 0.74, fy: 0.48 }));
  shot(S('idea11') - 0.1, [cap('Treat every warning as real, until someone checks it', MINT)]);
  const s03b = scene(S('idea12') - 0.4, pic('03', P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.34, fy: 0.5 })));
  drift(s03b, S('idea12'), dur('idea12') + 0.6, P({ zm: 1.12, fx: 0.44, fy: 0.55 }, { zm: 1.04, fx: 0.4, fy: 0.5 }));
  const cPaper = cap('Keep paper plans ready', MINT), cCare = cap('Care goes on without computers', MINT);
  shot(S('idea12') - 0.1, [cPaper]); swap(F('idea12', 0.45), cPaper, cCare);

  // ============================================================== REMEMBER  close1-close3
  const s01d = scene(S('close1') - 0.4, pic('01', P({ zm: 1.1, fx: 0.5, fy: 0.44 }, { zm: 1.04, fx: 0.4, fy: 0.45 })));
  drift(s01d, S('close1'), dur('close1') + 0.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.5 }));
  shot(S('close1') - 0.1, [cap('Think before you open a file you did not expect', GOLD)]);
  const s02d = scene(S('close2') - 0.4, pic('02', P({ zm: 1.1, fx: 0.5, fy: 0.44 }, { zm: 1.04, fx: 0.4, fy: 0.45 })));
  drift(s02d, S('close2'), dur('close2') + 0.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.5 }));
  const cWarn = cap('A warning appears? Tell someone.', GOLD), cKeep2 = cap('Keep telling until someone acts.', MINT);
  shot(S('close2') - 0.1, [cWarn]); swap(F('close2', 0.45), cWarn, cKeep2);
  t = cut(S('close3') - 0.2);
  bg(t, '04', 'scr1', K.lesson.T - t); dimOn(t);
  const dc3 = dur('close3');
  const words = [['Stop.', RED], ['Check another way.', GOLD], ['Tell someone.', MINT]].map(([s, c]) =>
    put(`<div class="disp" style="font-size:${P(96, 110)}px;color:${c};white-space:normal;max-width:${P(1200, 720)}px;width:max-content;text-align:center;line-height:1.1;background:rgba(8,14,26,.85);border-radius:${P(28, 36)}px;padding:${P(18, 24)}px ${P(44, 36)}px">${s}</div>`, [50, 46]));
  words.forEach((w, j) => shot(S('close3') + dc3 * j / 3 - 0.15, [w], { d: 0.25, scale: 0.9 }));
  const endc = put(`<div style="display:flex;flex-direction:column;align-items:center;gap:${P(24, 30)}px;text-align:center"><span class="chip f-gold hd" style="font-size:${OT}px">A true story</span>` +
    `<div class="disp" style="font-size:${P(84, 96)}px;line-height:1.1;white-space:normal;width:${P(1100, 720)}px">Eight Quiet Weeks</div><div style="width:${P(300, 360)}px;height:5px;background:${GOLD}"></div></div>`, [50, 50]);
  shot(E('close3') + 0.4, [endc], { d: 0.7 });
}
