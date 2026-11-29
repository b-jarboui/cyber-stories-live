// fake-supplier-2019 "The Supplier With the Same Name". Story: lessons/fake-supplier-2019/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every beat plays on a ChatGPT picture (web/art/fake-supplier-2019/picNN.png, see pictures.md) filling the frame, with a slow push-in or pan.
// The two papers of pic17 carry the comparison ON the sheets (they move with the picture). Amounts, the email and the bank screens sit on top.
// Phone (9:16): crops onto people, never letterboxed. Pictures load with decoding="sync" so a seek never shows an empty frame.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover, lesson } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1629', PAPER = '#F2EBDD', UI = '#20334A', GOLD = '#F2C46B', RED = '#FF8A80', MINT = '#7EE0C9',
    TXT = '#F6F8FB', INK = '#1d2a40', NAVY = '#22365a', SEC = '#b7c4d4';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, from top-left)
  const W_ = (id, s) => { const i = lesson.ids.indexOf(id), t = lesson.sentences[i], k = t.indexOf(s); if (k < 0) console.warn('W_ miss', id, s); return S(id) + dur(id) * Math.max(0, k) / t.length; };
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h) => [Math.round(w / 100 * VW * U), Math.round(h / 100 * VH * U)];
  let zc = 200;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(54, 88), OT = P(34, 60), MAC = P(66, 116);     // caption 6%+ of frame height, object text 4%+
  const CB = P([50, 95.5], [50, 96]);
  const band = (inner, maxW) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.8);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.12}px`) : ''}${tx(s, o.size || CAP, c, 800, 'text-wrap:balance')}`, (o.w || P(90, 96)) / 100 * VW * U), o.xy || CB, { anchor: o.anchor || 'b' });

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus)
  // layers: [{r: [x0, y0, x1, y1] (fractions of the picture), h: html}], shown through props l0, l1, ...
  const IA = 1672 / 941;
  let pz = 5, curPic = null;
  function pic(n, init, layers = []) {
    const W = VW * U, H = VH * U;
    const lp = {}; layers.forEach((_, k) => { lp['l' + k] = 0; });
    const lay = layers.length ? `<div class="sc" style="position:absolute;left:0;top:0;${FONT}">${layers.map(({ r, h }, k) => `<div class="ly" data-k="${k}" style="position:absolute;left:${r[0] * 100}%;top:${r[1] * 100}%;width:${(r[2] - r[0]) * 100}%;height:${(r[3] - r[1]) * 100}%;opacity:0;display:flex;flex-direction:column;align-items:center;text-align:center;white-space:normal;box-sizing:border-box">${h}</div>`).join('')}</div>` : '';
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}fake-supplier-2019/pic${n}.png" decoding="sync" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0">${lay}</div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, dy: P(0, 0.18), ...lp, ...init } });   // phone: dy lifts the faces into the top third
    const img = it.node.querySelector('img'), sc = it.node.querySelector('.sc'), ly = [...it.node.querySelectorAll('.ly')];
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H / 2 - (st.fy + st.dy) * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
      if (sc) { sc.style.width = iw + 'px'; sc.style.height = ih + 'px'; sc.style.transform = `translate(${x}px,${y}px)`; sc.style.fontSize = iw * 0.0215 + 'px';
        ly.forEach(e => { e.style.opacity = st['l' + e.dataset.k]; }); }
    };
    return it;
  }
  function scene(t, it, d = 0.5) { shot(t, []); fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }   // a cut clears the overlays
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');

  // ------------------------------------------------------------ overlays: the old ones leave (0.2 s), the new ones come in
  let cur = [];
  function shot(t, list, { d = 0.3, scale = 0.97 } = {}) {
    for (const it of cur) if (!list.includes(it)) fadeOut(it, t, 0.2);
    for (const it of list) if (!cur.includes(it)) fadeIn(it, t + 0.2, d, scale ? { scale } : {});
    cur = list;
  }
  const add = (t, it) => { if (!cur.includes(it)) { fadeIn(it, t, 0.3, { scale: 0.97 }); cur = [...cur, it]; } return it; };
  const drop = (t, it) => { fadeOut(it, t, 0.2); cur = cur.filter(x => x !== it); };
  const swap = (t, a, b) => { drop(t, a); add(t + 0.22, b); };
  const caps = (id, list) => {     // one caption at a time: [[word or null, text, colour, opts]]
    let prev = null;
    for (const [w, s, c, o] of list) { const it = cap(s, c, o); const t = w ? W_(id, w) - 0.1 : S(id) - 0.1; if (prev) swap(t, prev, it); else shot(t, [it]); prev = it; }
    return prev;
  };

  // ------------------------------------------------------------ objects (one at a time, beside the people)
  // R = right of the faces, L = left of the faces, C = low centre (under the faces); phone: always the lower half
  const POS = { R: [P([34, 44], [86, 24]), P([79, 36], [50, 44])], L: [P([34, 44], [86, 24]), P([21, 36], [50, 44])], C: [P([42, 24], [86, 24]), P([50, 71], [50, 44])], LO: [P([34, 44], [86, 24]), P([79, 36], [50, 54])] };
  const DEF = { st: 0, sig: 0, pr: 0 };
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { props: { ...DEF, ...props } }), n = it.node;
    const stp = [...n.querySelectorAll('.stp')], sg = [...n.querySelectorAll('.sigp')], btn = [...n.querySelectorAll('.btn')];
    it.fn = (t, s) => {
      stp.forEach(e => { e.style.opacity = Math.min(1, s.st * 1.5); e.style.transform = `translate(-50%,-50%) rotate(-8deg) scale(${1.6 - 0.6 * Math.min(1, s.st)})`; });
      sg.forEach(e => { e.style.strokeDashoffset = String(1 - Math.min(1, s.sig)); e.style.opacity = s.sig > 0.01 ? 1 : 0; });
      btn.forEach(e => { e.style.background = s.pr > 0.5 ? '#b98f3e' : GOLD; e.style.transform = `scale(${1 - 0.05 * Math.min(1, s.pr)})`; });
    };
    return it;
  }
  const stampH = (s, c, f) => `<div class="stp" style="position:absolute;left:50%;top:58%;opacity:0;border:${f * 0.14}px solid ${c};border-radius:${f * 0.25}px;padding:${f * 0.15}px ${f * 0.5}px;background:rgba(8,14,26,.75);white-space:nowrap">${tx(s, f * 1.25, c, 800, 'letter-spacing:.06em')}</div>`;
  // a dark panel: small label, one big amount, small line under it; optional stamp
  function amt(o, at = 'C', props = {}) {
    const [box, xy] = POS[at], [W, H] = BX(...box);
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;box-sizing:border-box;background:rgba(8,14,26,.86);border-radius:${Math.min(W, H) * 0.06}px;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.3}px;padding:${OT * 0.55}px;white-space:normal">
      ${o.l1 ? tx(o.l1, OT * 1.05, SEC, 700) : ''}${tx(o.a, o.size || MAC * P(0.95, 0.78), o.c || GOLD, 800)}${o.l2 ? tx(o.l2, OT * 1.05, o.l2c || TXT, 700) : ''}${o.stamp ? stampH(o.stamp, o.sc || MINT, OT) : ''}</div>`;
    return mk(html, xy, props);
  }
  // a bank screen: header, one line, one big word, one line; optional SEND PAYMENT button
  function bank(o, at = 'R', props = {}) {
    const [box, xy] = POS[at], [W, H] = BX(...box), hb = OT * 2, p = OT * 0.6;
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.5)${o.border ? `,inset 0 0 0 ${OT * 0.2}px ${o.border}` : ''};overflow:hidden;white-space:normal;display:flex;flex-direction:column">
      <div style="flex:none;min-height:${hb}px;background:#192a40;display:flex;align-items:center;padding:${OT * 0.2}px ${p}px;gap:${OT * 0.4}px;box-sizing:border-box"><div style="flex:none;width:${OT * 0.9}px;height:${OT * 0.9}px;border-radius:${OT * 0.2}px;background:#64748B"></div>${tx(o.head || 'Online banking', OT, SEC, 700)}</div>
      <div style="flex:1;padding:${p}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.3}px">
        ${o.l1 ? tx(o.l1, OT * 1.1, SEC, 700) : ''}${o.a ? tx(o.a, o.size || MAC * P(0.95, 0.85), o.c || GOLD, 800) : ''}${o.l2 ? tx(o.l2, OT * 1.1, o.l2c || TXT, 700) : ''}
      ${o.btn ? `<div class="btn" style="margin-top:${OT * 0.3}px;padding:${OT * 0.35}px ${OT * 0.9}px;border-radius:${OT * 0.35}px;background:${GOLD}">${tx(o.btn, OT * 1.1, INK, 800, 'letter-spacing:.03em;white-space:nowrap')}</div>` : ''}</div>
      ${o.stamp ? stampH(o.stamp, o.sc || RED, OT) : ''}</div>`;
    return mk(html, xy, props);
  }
  // the email: a mail window with From, then ONE line of the message
  function mail(line, at = 'R') {
    const [box, xy] = POS[at], [W, H] = BX(...box), p = OT * 0.6;
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;background:#FBFAF6;border-radius:${Math.min(W, H) * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;display:flex;flex-direction:column">
      <div style="flex:none;background:#E4E9F0;padding:${OT * 0.35}px ${p}px;border-bottom:${Math.max(2, OT * 0.06)}px solid #c5ccd6;display:flex;align-items:baseline;gap:${OT * 0.4}px">${tx('From:', OT, '#5b6b80', 700)}${tx('QUANTA', OT * 1.15, NAVY, 800, 'letter-spacing:.04em')}</div>
      <div style="flex:1;padding:${p}px ${p * 1.2}px;display:flex;align-items:center">${tx(line, OT * 1.3, INK, 700, 'text-wrap:balance')}</div></div>`;
    return mk(html, xy);
  }
  // a paper: title, one big word, ink lines, signature line; optional stamp
  const sigSvg = `<svg width="100%" height="100%" viewBox="0 0 200 50" preserveAspectRatio="none" style="display:block"><path class="sigp" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M6 38 C20 6 30 8 34 30 S48 46 56 22 S70 6 76 30 S96 42 104 26 C112 12 120 36 132 28 S160 18 194 30" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/></svg>`;
  function paper(o, at = 'R', props = {}) {
    const [box, xy] = POS[at], [W, H0] = BX(...box), H = Math.round(H0 * P(1, 1.25)), p = Math.min(W, H) * 0.07, f = OT;
    let ink = ''; for (let i = 0; i < 10; i++) ink += `<div style="height:${f * 0.28}px;width:${i % 4 === 3 ? 55 : 92 - (i * 7) % 18}%;margin:${f * 0.32}px 0;border-radius:${f}px;background:#d6cfbf"></div>`;
    const html = `<div style="position:relative;width:${W}px;height:${H}px;background:${PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column">
      <div style="border-bottom:${Math.max(3, f * 0.09)}px solid ${NAVY};padding-bottom:${f * 0.3}px">${tx(o.title, f * 1.05, NAVY, 800)}</div>
      <div style="margin-top:${f * 0.45}px;padding:${f * 0.2}px ${f * 0.45}px;border-left:${f * 0.22}px solid #8a5a1a;background:rgba(255,255,255,.45)">${tx(o.big, f * P(1.5, 1.25), '#8a5a1a', 800, 'letter-spacing:.06em')}</div>
      <div style="flex:1;min-height:0;overflow:hidden;margin:${f * 0.3}px 0">${ink}</div>
      ${o.sign ? `<div style="display:flex;align-items:flex-end;gap:${f * 0.5}px;height:${f * 2}px">${tx('Signature', f, '#5b6b80', 700)}<div style="flex:1;position:relative;height:100%;border-bottom:${Math.max(3, f * 0.08)}px solid #53657d"><div style="position:absolute;left:4%;right:8%;bottom:${f * 0.15}px;height:85%">${sigSvg}</div></div></div>` : ''}
      ${o.stamp ? stampH(o.stamp, RED, OT) : ''}</div>`;
    return mk(html, xy, props);
  }

  // ------------------------------------------------------------ the two papers of pic17 (text written ON the sheets)
  const em = (s, sz, c = INK, w = 800, extra = '') => `<div style="font-weight:${w};font-size:${sz}em;line-height:1.12;color:${c};${extra}">${s}</div>`;
  const TOP = P([0.36, 0.08, 0.74, 0.42], [0.405, 0.06, 0.705, 0.43]), BOT = P([0.35, 0.53, 0.75, 0.86], [0.405, 0.495, 0.705, 0.8]);
  const sheet = (name, line, c = NAVY, box = '') => `<div style="margin-top:.35em">${em(name, 2.3, NAVY, 800, 'letter-spacing:.08em')}</div><div style="margin-top:.3em;${box}">${em(line, 1.25, c, 800)}</div>`;
  const redBox = `border:.12em solid #b23b3b;border-radius:.3em;padding:.1em .45em;background:rgba(178,59,59,.08)`;
  const SHEETS = [
    { r: TOP, h: sheet('QUANTA', P('The real maker, in Asia', 'The real maker')) },            // l0
    { r: BOT, h: sheet('QUANTA', P('A copy, in Latvia', 'A copy'), '#8a5a1a') },              // l1
    { r: BOT, h: sheet('QUANTA', P('New bank account', 'New account'), '#b23b3b', redBox) },   // l2
    { r: BOT, h: sheet('QUANTA', P('A bank in another country', 'Other country'), '#b23b3b', redBox) }, // l3
  ];
  const DESK = P({ zm: 1, fx: 0.5, fy: 0.5, dy: 0 }, { zm: 1, fx: 0.555, fy: 0.5, dy: 0 }), DESK2 = P({ zm: 1.05, fx: 0.54, fy: 0.48, dy: 0 }, { zm: 1.04, fx: 0.555, fy: 0.5, dy: 0 });
  const desk = (ls = {}) => pic('17', { ...DESK, ...ls }, SHEETS);
  const sheetCap = P({}, {});

  // ============================================================== THE NUMBER  open1-open4  (pic01: the two colleagues among the records)
  const p01a = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.15, fx: 0.38, fy: 0.36 }));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('open4') - 0.4, P({ zm: 1.1, fx: 0.5, fy: 0.45 }, { zm: 1.2, fx: 0.6, fy: 0.34 }));
  const a120 = amt({ l1: 'Paid out in total', a: P('Over US$120 million', 'Over US$<br>120 million') });
  shot(S('open1') - 0.3, [a120]);
  caps('open2', [[null, 'Paid by two big American companies'], ['to bank accounts', 'To the wrong bank accounts', RED]]);
  caps('open3', [[null, 'Not to a stranger'], ['They thought', 'To a company they knew, they thought', GOLD]]);
  const p02a = scene(S('open4') - 0.4, pic('02', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.45, fy: 0.38 })));
  drift(p02a, S('open4'), E('place2') - S('open4'), P({ zm: 1.12, fx: 0.48, fy: 0.45 }, { zm: 1.18, fx: 0.5, fy: 0.36 }));
  shot(S('open4') - 0.1, [cap('The Supplier With the Same Name', TXT, { pre: 'A true story', size: CAP * 1.1 })]);

  // ============================================================== TWO BIG COMPANIES  place1-place3  (pic02 delivery, pic11 the real factory)
  caps('place1', [[null, 'United States, from about 2013', GOLD], ['Two big', 'Two big companies']]);
  caps('place2', [[null, 'Google and Facebook', GOLD, { size: CAP * 1.15 }], ['A magazine', 'A magazine named them. Both confirmed it.']]);
  const FAC = P({ zm: 2.2, fx: 0.86, fy: 0.3 }, { zm: 1.25, fx: 0.86, fy: 0.3, dy: 0 });
  const p11a = scene(S('place3') - 0.4, pic('11', FAC));
  drift(p11a, S('place3'), 4.2, P({ zm: 2.3, fx: 0.86, fy: 0.32 }, { zm: 1.3, fx: 0.84, fy: 0.3, dy: 0 }));
  const qPlate = amt({ l1: 'A computer maker in Asia', a: 'QUANTA', size: MAC * 1.2, l2: 'The real supplier', l2c: MINT });
  shot(S('place3') - 0.1, [qPlate]);
  const tAg = W_('place3', 'Again and again') - 0.3;
  const p02b = scene(tAg, pic('02', P({ zm: 1.3, fx: 0.4, fy: 0.5 }, { zm: 1.25, fx: 0.42, fy: 0.4 })));
  drift(p02b, tAg, E('place3') - tAg + 0.4, P({ zm: 1.45, fx: 0.38, fy: 0.55 }, { zm: 1.35, fx: 0.4, fy: 0.42 }));
  const cMil = cap('Again and again: millions of dollars', GOLD), cReal = cap('For real goods and services', MINT);
  shot(tAg + 0.2, [cMil]); swap(W_('place3', 'for real goods') - 0.1, cMil, cReal);

  // ============================================================== A COPIED NAME  name1-name3  (pic04: the thief at night)
  const p04a = scene(S('name1') - 0.5, pic('04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.34 })));
  drift(p04a, S('name1'), E('name3') - S('name1'), P({ zm: 1.12, fx: 0.46, fy: 0.42 }, { zm: 1.2, fx: 0.44, fy: 0.32 }));
  shot(S('name1') - 0.1, [cap('A man in Lithuania has a plan', GOLD)]);
  const reg = paper({ title: 'New company · Latvia', big: 'QUANTA' });
  const cLat = cap('He starts a company in Latvia'), cSame = cap('With the very same name', RED);
  shot(S('name2') - 0.1, [cLat]); add(W_('name2', 'And he gives') - 0.1, reg); swap(W_('name2', 'the very same name') - 0.1, cLat, cSame);
  const bLV = bank({ head: 'A bank in Latvia', l1: 'Account name', a: 'QUANTA', l2: 'The copy', l2c: RED });
  const bCY = bank({ head: 'A bank in Cyprus', l1: 'Account name', a: 'QUANTA', l2: 'The copy', l2c: RED });
  shot(S('name3') - 0.1, [bLV, cap("Bank accounts in his company's name")]);
  const cAcc = cur[1]; drop(W_('name3', 'in Cyprus') - 0.25, bLV); add(W_('name3', 'in Cyprus'), bCY); void cAcc;

  // ============================================================== THE EMAIL  mail1-mail4  (pic08: the clerk at her monitor)
  const p08a = scene(S('mail1') - 0.5, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.3 })));
  drift(p08a, S('mail1'), E('mail4') - S('mail1'), P({ zm: 1.12, fx: 0.55, fy: 0.42 }, { zm: 1.2, fx: 0.5, fy: 0.3 }));
  shot(S('mail1') - 0.1, [cap('Then the emails begin', GOLD)]);
  caps('mail2', [[null, 'To staff at the two companies'], ['and look as if', "As if the maker's own people wrote them", GOLD]]);
  const m1 = mail('Hello. Please pay what you owe to our account.'), m2 = mail('Here are the bank details.');
  shot(S('mail3') - 0.2, [m1]); swap(W_('mail3', 'Here are the bank details') - 0.15, m1, m2);
  const bName = bank({ head: 'Bank details', l1: 'Account name', a: 'QUANTA', l2: "The maker's name", l2c: GOLD });
  const cOwed = cap('The money is really owed', MINT), cName = cap("The account even has the maker's name", GOLD);
  shot(S('mail4') - 0.1, [cOwed]); drop(W_('mail4', 'And the account') - 0.1, cOwed); add(W_('mail4', 'And the account') + 0.1, bName); add(W_('mail4', 'And the account') + 0.1, cName);

  // ============================================================== YOUR TURN  (pic09: her hand over the mouse)
  const p09a = scene(S('turn') - 0.5, pic('09', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.32 })));
  drift(p09a, S('turn'), E('act1') - S('turn'), P({ zm: 1.35, fx: 0.42, fy: 0.62 }, { zm: 1.25, fx: 0.38, fy: 0.42 }));
  caps('turn', [[null, 'Now stop.', GOLD, { size: CAP * 1.1 }], ['Imagine', 'What would you do?', TXT, { pre: 'Your turn' }]]);

  // ============================================================== THE PAYMENTS  act1-act3
  const pay = bank({ l1: 'Pay the supplier', a: 'QUANTA', l2: 'The new account', btn: 'SEND PAYMENT' });
  shot(S('act1') - 0.1, [cap(P('The two companies did what the emails asked', 'They did what the emails asked'))]);
  add(W_('act1', 'They sent') - 0.3, pay); to(pay, W_('act1', 'They sent') + 0.6, 0.15, { pr: 1 });
  const p08b = scene(S('act2') - 0.4, pic('08', P({ zm: 1.3, fx: 0.4, fy: 0.4 }, { zm: 1.2, fx: 0.48, fy: 0.3 })));
  drift(p08b, S('act2'), dur('act2') + 0.5, P({ zm: 1.4, fx: 0.4, fy: 0.42 }, { zm: 1.28, fx: 0.48, fy: 0.3 }));
  caps('act2', [[null, 'Latvia and Cyprus, not Asia', RED], ['The payments went on', 'Payments went on until about 2015', GOLD]]);
  const p01b = scene(S('act3') - 0.4, pic('01', P({ zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.15, fx: 0.6, fy: 0.36 })));
  drift(p01b, S('act3'), dur('act3') + 0.5, P({ zm: 1.12, fx: 0.5, fy: 0.5 }, { zm: 1.22, fx: 0.6, fy: 0.34 }));
  shot(S('act3') - 0.2, [amt({ l1: 'In the end', a: P('Over US$120 million', 'Over US$<br>120 million') })]);

  // ============================================================== THE TRUTH  rev1-rev5  (pic11 the real maker, pic04 the thief)
  const p11b = scene(S('rev1') - 0.4, pic('11', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.48, fy: 0.32 })));
  drift(p11b, S('rev1'), W_('rev2', 'And that company') - S('rev1'), P({ zm: 1.12, fx: 0.48, fy: 0.42 }, { zm: 1.2, fx: 0.5, fy: 0.3 }));
  shot(S('rev1') - 0.1, [cap('The money never reached the computer maker', RED)]);
  shot(S('rev2') - 0.1, [cap('The accounts: a company with the same name')]);
  const tTh = W_('rev2', 'And that company') - 0.3;
  const p04b = scene(tTh, pic('04', P({ zm: 1.1, fx: 0.45, fy: 0.42 }, { zm: 1.15, fx: 0.44, fy: 0.32 })));
  drift(p04b, tTh, E('rev3') - tTh, P({ zm: 1.2, fx: 0.48, fy: 0.42 }, { zm: 1.25, fx: 0.46, fy: 0.3 }));
  shot(tTh + 0.1, [cap('That company belonged to the thief', RED)]);
  // the money moves on: one place at a time
  shot(S('rev3') - 0.1, [cap('He sends the money on, fast', GOLD)]);
  let prevC = null;
  for (const c of ['Latvia', 'Cyprus', 'Slovakia', 'Lithuania', 'Hungary', 'Hong Kong']) {
    const it = amt({ l1: 'Sent on to a bank in', a: c, size: MAC * 1.05 }, 'R');
    const t = W_('rev3', c) - 0.15;
    if (prevC) swap(t, prevC, it); else add(t, it);
    prevC = it;
  }
  const p04c = scene(S('rev4') - 0.4, pic('04', P({ zm: 1.4, fx: 0.38, fy: 0.55 }, { zm: 1.2, fx: 0.42, fy: 0.33 })));
  drift(p04c, S('rev4'), dur('rev4') + 0.4, P({ zm: 1.55, fx: 0.38, fy: 0.58 }, { zm: 1.3, fx: 0.42, fy: 0.33 }));
  const fake = paper({ title: 'Agreement', big: P('Signed. Stamped.', 'Stamped'), sign: 1, stamp: 'FAKE' }, 'LO');
  const cBanks = cap(P('Papers to show the banks that all was well', 'Papers for the banks')), cKinds = cap(P('Fake agreements, letters and bills', 'Fake agreements, letters, bills'), RED), cSig = cap(P('Fake signatures, fake stamps', 'Fake signatures and stamps'), RED);
  shot(S('rev4') - 0.1, [cBanks]); add(W_('rev4', 'Fake agreements') - 0.2, fake); swap(W_('rev4', 'Fake agreements') - 0.1, cBanks, cKinds);
  to(fake, W_('rev4', 'Fake agreements') + 0.3, 1.4, { sig: 1 }, 'linear');
  swap(W_('rev4', 'with fake signatures') - 0.1, cKinds, cSig); to(fake, W_('rev4', 'with fake signatures') + 0.4, 0.35, { st: 1 }, 'out');
  const p11c = scene(S('rev5') - 0.4, pic('11', P({ zm: 1.15, fx: 0.5, fy: 0.42 }, { zm: 1.15, fx: 0.5, fy: 0.3 })));
  drift(p11c, S('rev5'), dur('rev5') + 0.5, P({ zm: 1.25, fx: 0.5, fy: 0.4 }, { zm: 1.25, fx: 0.5, fy: 0.3 }));
  caps('rev5', [[null, 'The computer maker never sent the emails'], ['Only its name', 'Only its name was copied', GOLD]]);

  // ============================================================== HOW IT ENDED  end1-end5  (pic13 the arrest, pic02 the colleagues)
  const p13 = scene(S('end1') - 0.5, pic('13', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.52, fy: 0.32 })));
  drift(p13, S('end1'), E('end4') - S('end1'), P({ zm: 1.12, fx: 0.52, fy: 0.4 }, { zm: 1.15, fx: 0.52, fy: 0.3 }));
  caps('end1', [[null, 'March 2017: police in Lithuania arrest him', GOLD], ['In August', 'August: sent to New York, to face a court']]);
  caps('end2', [[null, 'March 2019: he pleads guilty'], ['That means', 'He admits it', GOLD]]);
  shot(S('end3') - 0.1, [amt({ l1: 'December 2019', a: '5 years', size: MAC * 1.25, l2: 'in prison' })]);
  const aPay = amt({ l1: 'Ordered to pay back', a: 'About<br>US$26 million' }), aGive = amt({ l1: 'And to give up', a: 'About<br>US$50 million more' });
  shot(S('end4') - 0.1, [aPay]); swap(W_('end4', 'and to give up') - 0.1, aPay, aGive);
  const p02c = scene(S('end5') - 0.4, pic('02', P({ zm: 1.4, fx: 0.7, fy: 0.33 }, { zm: 1.1, fx: 0.55, fy: 0.3, dy: 0 })));
  drift(p02c, S('end5'), dur('end5') + 0.6, P({ zm: 1.5, fx: 0.7, fy: 0.32 }, { zm: 1.1, fx: 0.62, fy: 0.3, dy: 0 }));
  caps('end5', [[null, 'Facebook says: most of its money came back', MINT], ['Google says', 'Google says: it got its money back', MINT]]);

  // ============================================================== THE TRICK  trick1-trick3  (pic17: the two papers, from above)
  const p17a = scene(S('trick1') - 0.4, desk());
  drift(p17a, S('trick1'), E('trick3') - S('trick1'), DESK2);
  shot(S('trick1') - 0.1, [cap('So what was the trick?', GOLD, { size: CAP * 1.1 })]);
  to(p17a, S('trick2') - 0.2, 0.4, { l0: 1 }); to(p17a, W_('trick2', 'He made his emails') - 0.2, 0.4, { l1: 1 });
  caps('trick2', [[null, 'He copied a name', RED], ['He made his emails', "Emails that look like the maker's"]]);
  const tLie = W_('trick3', 'Only the bank account') - 0.2;
  to(p17a, tLie, 0.4, { l1: 0, l2: 1 });
  caps('trick3', [[null, 'The money was really owed', MINT], ['Only the bank account', P('The name was right. The account was wrong.', 'Right name. Wrong account.'), RED]]);

  // ============================================================== ONE PHONE CALL  back1-back6 (imagined)
  const p09b = scene(S('back1') - 0.4, pic('09', P({ zm: 1.2, fx: 0.45, fy: 0.55 }, { zm: 1.15, fx: 0.4, fy: 0.38 })));
  drift(p09b, S('back1'), dur('back1') + 0.5, P({ zm: 1.3, fx: 0.42, fy: 0.6 }, { zm: 1.22, fx: 0.4, fy: 0.4 }));
  shot(S('back1') - 0.1, [cap('Imagine: back to the first email', GOLD)]);
  const p17b = scene(S('back2') - 0.4, desk({ l0: 1, l3: 1 }));
  drift(p17b, S('back2'), dur('back2') + 0.4, DESK2);
  shot(S('back2') - 0.1, [cap(P('New bank details, in another country', 'New details, other country'), RED)]);
  const p09c = scene(S('back3') - 0.4, pic('09', P({ zm: 1.3, fx: 0.42, fy: 0.6 }, { zm: 1.22, fx: 0.4, fy: 0.4 })));
  drift(p09c, S('back3'), 3, P({ zm: 1.15, fx: 0.45, fy: 0.5 }, { zm: 1.15, fx: 0.42, fy: 0.36 }));
  const tFind = W_('back3', 'They find') - 0.3;
  const cStops = cap('Someone stops', MINT), cNoAns = cap('No answer to the email'), cFile = cap("The maker's number, from their own files", MINT);
  shot(S('back3') - 0.1, [cStops]); swap(W_('back3', 'They do not answer') - 0.1, cStops, cNoAns);
  const p18a = scene(tFind, pic('18', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.32 })));
  drift(p18a, tFind, E('back4') - tFind, P({ zm: 1.12, fx: 0.52, fy: 0.42 }, { zm: 1.2, fx: 0.52, fy: 0.3 }));
  swap(tFind + 0.2, cNoAns, cFile);
  shot(S('back4') - 0.1, [cap('“Hello. Did you change your bank account?”', TXT, { size: CAP * 1.05 })]);
  const p11d = scene(S('back5') - 0.4, pic('11', P({ zm: 1.2, fx: 0.48, fy: 0.4 }, { zm: 1.2, fx: 0.48, fy: 0.3 })));
  drift(p11d, S('back5'), dur('back5'), P({ zm: 1.3, fx: 0.47, fy: 0.38 }, { zm: 1.3, fx: 0.47, fy: 0.3 }));
  shot(S('back5') - 0.1, [cap('“No. We did not. And we did not send that email.”', MINT, { size: CAP * 1.05 })]);
  const p18b = scene(S('back6') - 0.4, pic('18', P({ zm: 1.2, fx: 0.52, fy: 0.4 }, { zm: 1.25, fx: 0.52, fy: 0.3 })));
  drift(p18b, S('back6'), dur('back6') + 1.5, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.32 }));
  caps('back6', [[null, 'One phone call', MINT], ['And the trick', 'And the trick is over.', MINT, { size: CAP * 1.1 }]]);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea13
  const p17c = scene(S('idea1') - 0.6, desk({ l0: 1, l1: 1 }));
  drift(p17c, S('idea1') - 0.6, E('idea2') - S('idea1') + 0.6, DESK2);
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD)]);
  caps('idea2', [[null, 'Payment diversion', GOLD, { pre: 'This trick is called', size: CAP * 1.15 }], ['Some people', 'Also called: the fake supplier trick']]);
  const p08c = scene(S('idea3') - 0.4, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.3 })));
  const tFBI = W_('idea3', 'In twenty') - 0.3;
  drift(p08c, S('idea3'), tFBI - S('idea3'), P({ zm: 1.1, fx: 0.55, fy: 0.42 }, { zm: 1.18, fx: 0.5, fy: 0.3 }));
  caps('idea3', [[null, 'A kind of business email compromise', GOLD], ['a trick by email', "A trick by email to steal a company's money"]]);
  const p01c = scene(tFBI, pic('01', P({ zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.15, fx: 0.4, fy: 0.36 })));
  drift(p01c, tFBI, E('idea3') - tFBI, P({ zm: 1.12, fx: 0.5, fy: 0.48 }, { zm: 1.22, fx: 0.55, fy: 0.34 }));
  shot(tFBI + 0.1, [amt({ l1: 'FBI, 2024: business email compromise', a: P('2nd most costly', '2nd most<br>costly'), l2: 'of the crimes reported to it' })]);
  const p04d = scene(S('idea4') - 0.4, pic('04', P({ zm: 1.05, fx: 0.48, fy: 0.45 }, { zm: 1.12, fx: 0.42, fy: 0.32 })));
  drift(p04d, S('idea4'), dur('idea4') + 0.4, P({ zm: 1.15, fx: 0.48, fy: 0.42 }, { zm: 1.2, fx: 0.44, fy: 0.3 }));
  shot(S('idea4') - 0.1, [cap('He pretends to be a company you already pay', RED)]);
  const p09d = scene(S('idea5') - 0.4, pic('09', P({ zm: 1.2, fx: 0.45, fy: 0.55 }, { zm: 1.15, fx: 0.4, fy: 0.38 })));
  drift(p09d, S('idea5'), dur('idea5') + 0.4, P({ zm: 1.3, fx: 0.42, fy: 0.6 }, { zm: 1.22, fx: 0.4, fy: 0.4 }));
  caps('idea5', [[null, 'No new money asked for'], ['He only wants', 'Your normal payment, to his account', RED]]);
  const p02d = scene(S('idea6') - 0.4, pic('02', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.45, fy: 0.38 })));
  drift(p02d, S('idea6'), dur('idea6') + 0.6, P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.16, fx: 0.48, fy: 0.36 }));
  shot(S('idea6') - 0.1, [cap('It works in four steps', GOLD, { size: CAP * 1.1 })]);
  // the four steps: one step, one picture
  const p17d = scene(S('idea7') - 0.4, desk({ l0: 1, l1: 1 }));
  drift(p17d, S('idea7'), dur('idea7') + 0.4, DESK2);
  shot(S('idea7') - 0.1, [cap('One: he copies the name of a real supplier', RED)]);
  const p08d = scene(S('idea8') - 0.4, pic('08', P({ zm: 1.05, fx: 0.52, fy: 0.45 }, { zm: 1.1, fx: 0.5, fy: 0.3 })));
  drift(p08d, S('idea8'), dur('idea8') + 0.4, P({ zm: 1.12, fx: 0.55, fy: 0.42 }, { zm: 1.18, fx: 0.5, fy: 0.3 }));
  shot(S('idea8') - 0.1, [mail('Please pay us here.'), cap('Two: a message says, pay us here')]);
  const p09e = scene(S('idea9') - 0.4, pic('09', P({ zm: 1.2, fx: 0.45, fy: 0.55 }, { zm: 1.15, fx: 0.4, fy: 0.38 })));
  drift(p09e, S('idea9'), dur('idea9') + 0.4, P({ zm: 1.3, fx: 0.42, fy: 0.6 }, { zm: 1.22, fx: 0.4, fy: 0.4 }));
  const pay2 = bank({ l1: 'Pay the supplier', a: 'QUANTA', l2: 'The new account', btn: 'SEND PAYMENT' });
  shot(S('idea9') - 0.1, [pay2, cap(P('Three: someone pays, without checking', 'Three: someone pays, unchecked'))]); to(pay2, S('idea9') + 1.4, 0.15, { pr: 1 });
  const p04e = scene(S('idea10') - 0.4, pic('04', P({ zm: 1.1, fx: 0.45, fy: 0.42 }, { zm: 1.15, fx: 0.44, fy: 0.32 })));
  drift(p04e, S('idea10'), dur('idea10') + 0.6, P({ zm: 1.2, fx: 0.5, fy: 0.45 }, { zm: 1.22, fx: 0.46, fy: 0.3 }));
  shot(S('idea10') - 0.1, [cap('Four: the money is moved away fast', RED)]);
  // the warning signs, written on the copy
  const p17e = scene(S('idea11') - 0.4, desk({ l0: 1, l2: 1 }));
  drift(p17e, S('idea11'), dur('idea11') + 0.4, DESK2);
  to(p17e, W_('idea11', 'or a bank in a different') - 0.2, 0.4, { l2: 0, l3: 1 });
  caps('idea11', [[null, 'Warning sign: new bank details', RED], ['or a bank in a different', 'Or a bank in another country', RED]]);
  // the defence
  const p18c = scene(S('idea12') - 0.4, pic('18', P({ zm: 1.05, fx: 0.5, fy: 0.48 }, { zm: 1.1, fx: 0.5, fy: 0.32 })));
  drift(p18c, S('idea12'), dur('idea12') + 0.4, P({ zm: 1.15, fx: 0.52, fy: 0.42 }, { zm: 1.2, fx: 0.52, fy: 0.3 }));
  caps('idea12', [[null, 'Call on a number you already have', MINT, { pre: 'The defence' }], ['never the one', 'Never the number in the message', RED]]);
  const p21a = scene(S('idea13') - 0.4, pic('21', P({ zm: 1.15, fx: 0.55, fy: 0.45 }, { zm: 1, fx: 0.42, fy: 0.4 })));
  drift(p21a, S('idea13'), dur('idea13') + 0.5, P({ zm: 1.22, fx: 0.55, fy: 0.45 }, { zm: 1.05, fx: 0.44, fy: 0.38 }));
  shot(S('idea13') - 0.1, [cap('A second person checks every change of bank details', MINT)]);

  // ============================================================== REMEMBER  close1-close3  (pic21: the team, together)
  const p21b = scene(S('close1') - 0.5, pic('21', P({ zm: 1.2, fx: 0.5, fy: 0.42 }, { zm: 1, fx: 0.44, fy: 0.4 })));
  drift(p21b, S('close1'), K.lesson.T - S('close1'), P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.76, fy: 0.38 }));
  shot(S('close1') - 0.1, [cap('So remember this story', GOLD)]);
  caps('close2', [[null, 'A name that looks right is not proof.', RED], ['Ask the real', 'Ask the real company.', MINT, { size: CAP * 1.1 }]]);
  shot(S('close3') - 0.1, [cap('Stop. Check another way. Tell someone.', GOLD, { size: CAP * P(1.1, 1) })]);
  void sheetCap; void fadeOut; void move; void PAPER;
}
