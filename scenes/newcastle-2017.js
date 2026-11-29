// newcastle-2017 "The Wrong Attachment". Story: lessons/newcastle-2017/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every beat plays on a ChatGPT picture (web/art/newcastle-2017/picNN.png, see pictures.md) filling the frame, with a slow push-in or pan.
// The story's objects (2,743, the invitation email, the attachment, the spreadsheet, 77, the ICO number) and short captions sit on top.
// Phone (9:16): crops onto the people, never letterboxed; the faces sit in the top third (prop sy) and every card sits below them.
// Pictures load with decoding="sync" so a seek never shows an empty frame.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover, lesson } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1629', PAPER = '#FBFAF6', UI = '#20334A', GOLD = '#F2C46B', RED = '#FF8A80', MINT = '#7EE0C9',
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
  const cap = (s, c = TXT, o = {}) => capMark(put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.12}px`) : ''}${tx(s, o.size || CAP, c, 800, 'text-wrap:balance')}`, (o.w || P(90, 96)) / 100 * VW * U), o.xy || CB, { anchor: o.anchor || 'b' }));
  function capMark(it) { it.isCap = true; return it; }

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus), sy (where fy lands)
  const IA = 1672 / 941, SY = P(0.5, 0.2);
  // phone: one tested zoom per picture, the picture sits on the frame's bottom edge (lifted as far as it goes), so every chin is above 40% of the
  // frame and the card slot (40-68%) and the caption below it never cover a face. zoom = 0.61 / (1 - chin level in the picture)
  const PHN = { '01': 1, '02': 1.12, '03': 1.06, '04': 1, '05': 1.43, '06': 1.23, '08': 1.37, '09': 1.15, '10': 1, '13': 1.2 };
  const fixP = (n, p, end) => { if (!K.portrait || !PHN[n] || (p.fx === undefined && p.zm === undefined && p.fy === undefined)) return p; return { ...p, zm: PHN[n] + (end ? 0.04 : 0), fy: 1, sy: 1 }; };
  let pz = 5, curPic = null;
  function pic(n, init) {
    init = fixP(n, init);
    const W = VW * U, H = VH * U;
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}newcastle-2017/pic${n}.png" decoding="sync" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, sy: SY, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H * st.sy - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    it.n = n;
    return it;
  }
  function scene(t, it, d = 0.5) { shot(t, []); fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }   // a cut clears the overlays
  const move = (it, t, d, p) => to(it, t, d, fixP(it.n, p, true), 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, fixP(it.n, p, true), 'linear');
  // a picture shown from t0 to t1 with one slow move (laptop crop a -> b, phone crop c -> d)
  const play = (n, t0, t1, a, b, c, d, cut = 0.5) => { const it = cut === 0 ? pic(n, P(a, c)) : scene(t0, pic(n, P(a, c)), cut); drift(it, t0 + cut, Math.max(0.5, t1 - t0 - cut), P(b, d)); return it; };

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
  const say = (t, it) => { for (const c of cur.filter(x => x.isCap)) drop(t, c); add(t + 0.22, it); return it; };   // replaces the caption, keeps the object
  const caps = (id, list) => {     // one caption at a time: [[word or null, text, colour, opts]]
    let prev = null;
    for (const [w, s, c, o] of list) { prev = say(w ? W_(id, w) - 0.1 : S(id) - 0.1, cap(s, c, o)); }
    return prev;
  };

  // ------------------------------------------------------------ objects: one at a time, beside the people (laptop) or under the faces (phone)
  // [laptop box, laptop centre]; phone: always the lower middle, under the faces and above the caption
  const PH = [[88, 26], [50, 40]];
  const POS = {
    R: [[36, 44], [78, 38]], RT: [[38, 38], [72, 30]], L: [[32, 36], [30, 29]], C: [[28, 40], [50, 55]], C6: [[24, 40], [55, 52]], CW: [[38, 30], [54, 64]], M: [[42, 44], [72, 40]], S5: [[40, 44], [70, 28]],
  };
  const at = k => P(POS[k], PH);
  const ANCH = P('c', 't');
  const DEF = { att: 1, pr: 0, c: -1, cnt: 1 };
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { anchor: ANCH, props: { ...DEF, ...props } }), n = it.node;
    const att = [...n.querySelectorAll('.att')], btn = [...n.querySelectorAll('.btn')], col = [...n.querySelectorAll('.col')], cnt = [...n.querySelectorAll('.cnt')];
    it.fn = (t, s) => {
      att.forEach(e => { e.style.opacity = s.att; e.style.transform = `translateY(${(1 - s.att) * OT}px)`; });
      btn.forEach(e => { e.style.background = s.pr > 0.5 ? '#b98f3e' : GOLD; e.style.transform = `scale(${1 - 0.07 * Math.min(1, s.pr)})`; });
      const c = Math.round(s.c);
      col.forEach(e => { const k = +e.dataset.k, on = k === c; if (K.portrait) e.style.display = (k === Math.max(0, c)) ? 'block' : 'none'; else { e.style.background = on ? GOLD : 'transparent'; e.style.color = on ? INK : NAVY; } });
      cnt.forEach(e => { e.style.opacity = s.cnt; });
    };
    return it;
  }
  // a dark panel: small label, one big word or number, small line under it
  function amt(o, k = 'R', props = {}) {
    const [box, xy] = at(k), [W, H] = BX(...box);
    const html = `<div style="position:relative;width:${W}px;min-height:${Math.round(H * 0.8)}px;box-sizing:border-box;background:rgba(8,14,26,.86);border-radius:${Math.min(W, H) * 0.06}px;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.3}px;padding:${OT * 0.55}px;white-space:normal">
      ${o.l1 ? tx(K.portrait && o.l1s ? o.l1s : o.l1, OT * 1.05, SEC, 700, 'text-wrap:balance') : ''}${tx(o.a, o.size || MAC * P(0.95, 0.72), o.c || GOLD, 800, 'text-wrap:balance')}${o.l2 ? tx(o.l2, OT * 1.05, o.l2c || TXT, 700, 'text-wrap:balance') : ''}</div>`;
    return mk(html, xy, props);
  }
  // the invitation email: a mail window, one subject, the attachment (a plain file chip) and, optionally, the Send button
  const clip = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M16.5 6.5 L8.2 14.8 a2.2 2.2 0 0 0 3.1 3.1 L19.4 9.8 a4 4 0 0 0 -5.7 -5.7 L5.3 12.5 a5.6 5.6 0 0 0 7.9 7.9 L19 14.6" fill="none" stroke="#53657d" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const fileIco = s => `<svg width="${s * 0.8}" height="${s}" viewBox="0 0 20 25"><path d="M2 1 H13 L18 6 V24 H2Z" fill="#fff" stroke="#53657d" stroke-width="1.6"/><path d="M13 1 V6 H18" fill="none" stroke="#53657d" stroke-width="1.6"/><path d="M5 11 H15 M5 15 H15 M5 19 H12" stroke="#9fb0c4" stroke-width="1.6"/></svg>`;
  function mail(o = {}, k = 'R', props = {}) {
    const [box, xy] = at(k), [W] = BX(...box), p = OT * 0.6;
    const bunt = `<svg width="100%" height="${OT * 1.1}" viewBox="0 0 200 22" preserveAspectRatio="none" style="display:block"><path d="M0 2 Q100 14 200 2" fill="none" stroke="#c9a76a" stroke-width="1.4"/>${[...Array(9)].map((_, i) => { const x = 10 + i * 22, y = 2 + 12 * (1 - Math.pow((x - 100) / 100, 2)) * 0.95; return `<path d="M${x - 6} ${y} L${x + 6} ${y} L${x} ${y + 9}Z" fill="${['#E07A5F', '#F2C46B', '#7EC8C0', '#8FB3E8'][i % 4]}"/>`; }).join('')}</svg>`;
    const html = `<div style="position:relative;width:${W}px;background:${PAPER};border-radius:${OT * 0.45}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;display:flex;flex-direction:column">
      ${K.portrait ? '' : `<div style="flex:none;background:#E4E9F0;padding:${OT * 0.35}px ${p}px;border-bottom:${Math.max(2, OT * 0.06)}px solid #c5ccd6">${tx(o.head || 'New email', OT, '#5b6b80', 700)}</div>`}
      ${K.portrait ? '' : `<div style="padding:${p * 0.6}px ${p}px 0">${bunt}</div>`}
      <div style="padding:${p * 0.5}px ${p}px ${p * 0.5}px;text-align:center">${tx(o.subj || P('Summer party invitation', 'Party invitation'), OT * P(1.3, 1.15), NAVY, 800, 'text-wrap:balance')}</div>
      <div class="att" style="margin:0 ${p}px ${p}px;display:flex;align-items:center;gap:${OT * 0.35}px;border:${Math.max(2, OT * 0.07)}px solid ${o.attC || '#9fb0c4'};border-radius:${OT * 0.3}px;padding:${OT * 0.3}px ${OT * 0.45}px;background:#fff">${clip(OT * 1.1)}${fileIco(OT * 1.3)}${tx(K.portrait && o.atts ? o.atts : (o.att || 'Attachment'), OT, o.attC ? '#a33a3a' : INK, 800)}</div>
      ${o.send ? `<div style="display:flex;justify-content:flex-end;padding:0 ${p}px ${p}px"><div class="btn" style="padding:${OT * 0.3}px ${OT * 1}px;border-radius:${OT * 0.3}px;background:${GOLD}">${tx('Send', OT * 1.1, INK, 800)}</div></div>` : ''}</div>`;
    return mk(html, xy, props);
  }
  // the spreadsheet: three columns (phone: one column at a time), anonymous grey rows, the count at the foot
  function sheet(o = {}, k = 'M', props = {}) {
    const [box, xy] = at(k), [W] = BX(...box), p = OT * 0.5, f = OT * P(0.95, 1.05);
    const heads = ['Name', 'Address', 'Date of birth'];
    const fr = P('0.9fr 1.2fr 1.7fr', '1fr');
    const head = K.portrait
      ? `<div style="background:${GOLD};border-radius:${OT * 0.2}px;padding:${OT * 0.2}px ${OT * 0.4}px">${heads.map((h, i) => `<div class="col" data-k="${i}" style="display:${i ? 'none' : 'block'};${FONT}font-weight:800;font-size:${Math.round(f * 1.1)}px;line-height:1.18;color:${INK}">${h}</div>`).join('')}</div>`
      : `<div style="display:grid;grid-template-columns:${fr};gap:${OT * 0.2}px">${heads.map((h, i) => `<div class="col" data-k="${i}" style="border-radius:${OT * 0.2}px;padding:${OT * 0.15}px ${OT * 0.25}px;${FONT}font-weight:800;font-size:${Math.round(f)}px;line-height:1.18;color:${NAVY};white-space:nowrap">${h}</div>`).join('')}</div>`;
    let rows = '';
    const nr = P(4, 1), nc = P(3, 2);
    for (let r = 0; r < nr; r++) rows += `<div style="display:grid;grid-template-columns:${P(fr, '1fr 1fr')};gap:${OT * 0.3}px;padding:${OT * 0.22}px ${OT * 0.25}px;border-top:2px solid #dfe5ec">${[...Array(nc)].map((_, c) => `<i style="display:block;height:${OT * 0.34}px;width:${55 + ((r * 7 + c * 13) % 40)}%;border-radius:${OT}px;background:#c3ccd8"></i>`).join('')}</div>`;
    const html = `<div style="position:relative;width:${W}px;background:${PAPER};border-radius:${OT * 0.4}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">
      <div style="background:#2f6b4f;margin:${-p}px ${-p}px ${p * 0.6}px;padding:${OT * 0.3}px ${p}px">${tx(o.title || P('Internal spreadsheet', 'Spreadsheet'), OT, '#F6F8FB', 800)}</div>
      ${head}${rows}
      ${o.count ? `<div class="cnt" style="margin-top:${p * 0.5}px;text-align:center;background:rgba(8,14,26,.9);border-radius:${OT * 0.3}px;padding:${OT * 0.2}px">${tx(o.count, OT * P(1.35, 1), GOLD, 800)}</div>` : ''}</div>`;
    return mk(html, xy, props);
  }

  // ============================================================== THE NUMBER  open1-open5  (pic01: a family that got the email, at home)
  const p01a = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.3, fx: 0.47, fy: 0.17 }));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('place1') - 0.5, P({ zm: 1.12, fx: 0.45, fy: 0.42 }, { zm: 1.4, fx: 0.47, fy: 0.17 }));
  add(S('open1') - 0.3, amt({ a: '2,743', size: MAC * P(1.5, 1.35), l2: 'people' }, 'R'));
  caps('open2', [[null, P('Their details were sent out by mistake', 'Details sent out by mistake')], ['with one party', 'With one party invitation', GOLD]]);
  shot(S('open3') - 0.1, [cap('Not an attack. Nobody broke in.', MINT)]);
  shot(S('open4') - 0.1, [mail({}, 'R'), cap(P('One friendly invitation. One wrong file.', 'One invitation. One wrong file.'), GOLD)]);
  shot(S('open5') - 0.1, [cap('The Wrong Attachment', TXT, { pre: 'A true story · scenes rebuilt', size: CAP * 1.12 })]);

  // ============================================================== AN ORDINARY JOB  place1-place5  (pic02: the employee and a colleague with the party picture)
  const p02 = play('02', S('place1') - 0.5, S('place3'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.15, fx: 0.52, fy: 0.32 }, { zm: 1.2, fx: 0.52, fy: 0.32 });
  shot(S('place1') - 0.1, [cap('Newcastle, England · June 2017', GOLD)]);
  caps('place2', [[null, 'The city council'], ['One small team', 'One small team: adoption', GOLD], ['helping children', 'Helping children join new families', MINT]]);
  if (K.portrait) move(p02, S('place3') - 0.3, 1.4, { fx: 0.21, fy: 0.17, zm: 1.15 });
  else drift(p02, S('place3'), E('place4') - S('place3'), { zm: 1.14, fx: 0.4, fy: 0.42 });
  shot(S('place3') - 0.1, [cap('Every year: a summer party for adoptive families', GOLD)]);
  caps('place4', [[null, 'A happy event'], ['And someone', 'Someone has to send the invitations']]);
  if (K.portrait) move(p02, S('place5') - 0.3, 1.4, { fx: 0.52, fy: 0.32, zm: 1.2 });
  else drift(p02, S('place5'), dur('place5'), { zm: 1.2, fx: 0.52, fy: 0.4 });
  shot(S('place5') - 0.1, [cap('An ordinary job', TXT, { size: CAP * 1.1 })]);

  // ============================================================== THE INVITATION  mail1-mail5 + YOUR TURN  (pic03: the employee at the monitor)
  const p03a = play('03', S('mail1') - 0.5, S('mail5'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.06, fx: 0.55, fy: 0.5 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, { zm: 1.05, fx: 0.42, fy: 0.3 });
  shot(S('mail1') - 0.1, [cap('Thursday, 15 June 2017', GOLD)]);
  const m0 = mail({}, 'R', { att: 0 });
  shot(S('mail2') - 0.1, [m0, cap('Each one: an email invitation')]);
  to(m0, S('mail3') + 0.6, 0.5, { att: 1 }, 'out');
  caps('mail3', [[null, 'The employee adds a file'], ['This is called', 'This is called an attachment', GOLD]]);
  caps('mail4', [[null, P('A file that travels inside an email', 'A file inside an email'), GOLD], ['like a paper', P('Like a paper inside an envelope', 'Like paper in an envelope')]]);
  const mS = mail({ send: 1 }, 'R');
  shot(S('mail5') - 0.1, [mS, cap('The mouse moves to Send')]);
  drift(p03a, S('mail5'), E('turn') - S('mail5') + 0.5, P({ zm: 1.25, fx: 0.5, fy: 0.65, sy: 0.5 }, { zm: 1.05, fx: 0.42, fy: 0.3 }));
  // YOUR TURN: hold on the hand above the mouse (phone: the face on top, the question in the middle, the mouse below)
  shot(S('turn') - 0.1, [cap('Now stop. What would you do?', TXT, { pre: 'Your turn', size: CAP * 1.08, xy: P([71, 52], [50, 70]), w: P(46, 96) })]);

  // ============================================================== SEND  act1-act3  (pic03 the click, pic04 the parent at home)
  const mS2 = mail({ send: 1 }, 'R');
  shot(S('act1') - 0.3, [mS2, cap('The employee pressed Send.', RED)]);
  to(mS2, W_('act1', 'The employee pressed') + 0.9, 0.15, { pr: 1 });
  const p04a = play('04', S('act2') - 0.4, E('act3') + 0.3, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.58, fy: 0.4 }, { zm: 1.15, fx: 0.64, fy: 0.17 }, { zm: 1.22, fx: 0.62, fy: 0.17 }, 0.4);
  void p04a;
  shot(S('act2') - 0.1, [amt({ l1: 'The emails went out to', a: '77', size: MAC * P(1.5, 1.35), l2: 'people' }, 'L')]);
  const mR = mail({ head: 'Inbox · new email', att: 'Attachment: the wrong file', atts: 'The wrong file', attC: '#d06060' }, 'L');
  shot(S('act3') - 0.1, [mR, cap('And the file went with them.')]);
  say(W_('act3', 'It was the wrong') - 0.1, cap('It was the wrong one.', RED, { size: CAP * 1.05 }));

  // ============================================================== THE LIST  rev1-rev5  (pic05: the parent reads it, the child plays)
  const p05a = play('05', S('rev1') - 0.4, E('rev5'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.3, fy: 0.35 }, { zm: 1.28, fx: 0.3, fy: 0.35 }, 0.4);
  void p05a;
  const sh1 = sheet({ count: '2,743 people' }, 'S5', { cnt: 0 });
  shot(S('rev1') - 0.1, [sh1, cap('An internal spreadsheet', GOLD)]);
  say(W_('rev1', 'A table made') - 0.1, cap(P("For the council's own work only", 'For council work only')));
  to(sh1, S('rev2') + 0.4, 0.4, { cnt: 1 });
  say(S('rev2') - 0.1, cap('The details of 2,743 people', GOLD));
  caps('rev3', [[null, 'Children who had been adopted', GOLD], ['Their parents', 'Their parents'], ['And the social', 'And their social workers']]);
  set(sh1, W_('rev4', 'names') - 0.1, { c: 0 }); set(sh1, W_('rev4', 'addresses') - 0.1, { c: 1 }); set(sh1, W_('rev4', 'dates of birth') - 0.1, { c: 2 });
  caps('rev4', [[null, P('Names, addresses, dates of birth', 'Names, addresses, birth dates')], ['including the birthdays', P("Even the adopted children's birthdays", "Even the children's birthdays"), RED]]);
  shot(S('rev5') - 0.1, [cap('77 people got a list never meant for them', RED)]);

  // ============================================================== HOW IT ENDED  end1-end7  (pic06: the employee, the colleague on the phone)
  const p06a = play('06', S('end1') - 0.5, S('end5'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1.15, fx: 0.3, fy: 0.35 }, { zm: 1.15, fx: 0.3, fy: 0.35 });
  caps('end1', [[null, 'The council said sorry', GOLD], ['I am truly sorry', '“I am truly sorry for the distress caused to all those affected.”', TXT, { size: CAP * 0.95 }]]);
  caps('end2', [[null, 'Human error, it said', GOLD], ['and a failure', 'Its usual procedures were not followed', RED]]);
  if (K.portrait) move(p06a, W_('end3', 'It began') - 0.3, 1.4, { fx: 0.73 });
  shot(S('end3') - 0.1, [amt({ l1: 'All 77 people were asked', a: 'Delete the file', size: MAC * P(0.8, 0.7) }, 'C6')]);
  say(S('end3') + 0.1, cap('The council asked them all'));
  say(W_('end3', 'It began') - 0.1, cap('It contacted everyone affected', MINT));
  say(W_('end3', 'opened a helpline') - 0.1, cap('It opened a helpline', MINT));
  shot(S('end4') - 0.1, [cap('It offered counselling to anyone involved', MINT)]);
  const p06b = play('06', S('end5') - 0.4, E('end7') + 0.2, { zm: 1.35, fx: 0.25, fy: 0.35 }, { zm: 1.45, fx: 0.25, fy: 0.34 }, { zm: 1.15, fx: 0.3, fy: 0.35 }, { zm: 1.22, fx: 0.3, fy: 0.35 }, 0.4);
  void p06b;
  shot(S('end5') - 0.1, [amt({ l1: "The country's data watchdog", l1s: 'The data watchdog', a: 'ICO', size: MAC * 1.3, l2: 'made enquiries' }, 'R')]);
  say(S('end5') + 0.3, cap(P('The Information Commissioner’s Office', 'Information Commissioner’s Office')));
  shot(S('end6') - 0.1, [cap('A law firm was contacted about claims for money', GOLD)]);
  shot(S('end7') - 0.1, [cap('The final decision: not in the reports we found')]);

  // ============================================================== THE MISTAKE  trick1-trick4  (pic08: the parent holds the laptop, outside the office)
  const p08a = play('08', S('trick1') - 0.4, E('trick4') + 0.3, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.45, fy: 0.48 }, { zm: 1.25, fx: 0.36, fy: 0.37 }, { zm: 1.32, fx: 0.38, fy: 0.37 }, 0.4);
  void p08a;
  caps('trick1', [[null, 'So what was the trick?', GOLD], ['This time', 'No trick. No thief.', MINT, { size: CAP * 1.08 }]]);
  shot(S('trick2') - 0.1, [amt({ l1: 'Private details reach the wrong people', l1s: 'Private details leak', a: 'Data breach', size: MAC * P(1.05, 0.75), c: RED }, 'RT')]);
  caps('trick3', [[null, 'No hacker needed'], ['A wrong file', P('A wrong file and a Send button are enough', 'A wrong file and Send: enough'), RED]]);
  caps('trick4', [[null, P('The copy is now outside the office', 'The copy is outside the office'), GOLD], ['the council could only', P('The council could only ask: please delete it', 'They could only ask: delete it')]]);

  // ============================================================== ONE LOOK  back1-back6 (imagined)  (pic03 the same desk, pic09 the colleague points)
  const p03b = play('03', S('back1') - 0.5, S('back3'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.06, fx: 0.5, fy: 0.48 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, { zm: 1.1, fx: 0.42, fy: 0.3 });
  shot(S('back1') - 0.1, [cap('Imagine a different ending', GOLD, { size: CAP * 1.08 })]);
  say(W_('back1', 'to that Thursday') - 0.1, cap('Back to that Thursday in June'));
  const mB = mail({ send: 1 }, 'R');
  shot(S('back2') - 0.1, [mB, cap(P('The same invitation. The same file.', 'Same invitation. Same file.'))]);
  say(W_('back2', 'But this time') - 0.1, cap(P('This time, before Send, the employee stops.', 'This time, the employee stops.'), MINT));
  drift(p03b, S('back3'), dur('back3'), P({ zm: 1.1, fx: 0.55, fy: 0.45 }, { zm: 1.1, fx: 0.42, fy: 0.3 }));
  const sh2 = sheet({}, 'M');
  shot(S('back3') - 0.1, [sh2, cap(P('They open the attachment and look inside', 'They open it and look inside'), MINT)]);
  const p09a = play('09', S('back4') - 0.4, E('back6') + 0.3, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.48, fy: 0.42 }, { zm: 1.15, fx: 0.46, fy: 0.35 }, { zm: 1.2, fx: 0.47, fy: 0.34 }, 0.4);
  void p09a;
  caps('back4', [[null, 'A party invitation needs no list of thousands', GOLD], ['So they ask', 'So they ask a colleague to look too', MINT]]);
  shot(S('back5') - 0.1, [cap('“Wait. This is the wrong file.”', TXT, { size: CAP * 1.12 })]);
  caps('back6', [[null, 'One look', MINT, { size: CAP * 1.1 }], ['And the mistake', 'And the mistake never leaves the office', MINT]]);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea14
  const p10a = play('10', S('idea1') - 0.6, S('idea6'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.08, fx: 0.5, fy: 0.42 }, { zm: 1.1, fx: 0.33, fy: 0.2 }, { zm: 1.15, fx: 0.33, fy: 0.2 }, 0.6);
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD, { pre: 'General advice' })]);
  shot(S('idea2') - 0.1, [cap('The wrong attachment', GOLD, { pre: 'This mistake is called', size: CAP * 1.15 })]);
  shot(S('idea3') - 0.1, [amt({ l1: 'Private information goes out', a: 'Data breach', size: MAC * P(1.05, 0.75), c: RED }, 'CW')]);
  if (K.portrait) move(p10a, S('idea4') - 0.3, 1.4, { fx: 0.69 });
  caps('idea4', [[null, 'Nobody is the attacker'], ['The danger is', P('The danger: a busy, ordinary moment', 'Danger: a busy, ordinary moment'), GOLD]]);
  const ico = amt({ l1: 'UK watchdog (ICO): emails to many people the wrong way', l1s: 'ICO: emails sent the wrong way', a: 'Nearly 1,000', l2: 'reported since 2019' }, 'CW');
  shot(S('idea5') - 0.1, [cap('A close cousin of this mistake')]);
  add(W_('idea5', 'emails sent') - 0.1, ico);
  say(S('idea5b') - 0.1, cap(P('Always in its top ten kinds of mistake', 'Always in its top ten'), GOLD));
  // the four steps: one step, one picture
  const p03c = play('03', S('idea6') - 0.4, E('idea8'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.52, fy: 0.55 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, { zm: 1.1, fx: 0.42, fy: 0.3 }, 0.4);
  void p03c;
  shot(S('idea6') - 0.1, [cap('It happens in four steps', GOLD, { size: CAP * 1.1 })]);
  shot(S('idea7') - 0.1, [mail({}, 'R'), cap('One: a file attached in a hurry')]);
  shot(S('idea8') - 0.1, [mail({ att: 'Attachment: not opened', atts: 'Not opened', attC: '#d06060' }, 'R'), cap('Two: nobody opens it to look', RED)]);
  play('04', S('idea9') - 0.4, E('idea9') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.58, fy: 0.4 }, { zm: 1.15, fx: 0.64, fy: 0.17 }, { zm: 1.22, fx: 0.62, fy: 0.17 }, 0.4);
  shot(S('idea9') - 0.1, [amt({ a: 'Many people', l2: 'at once' }, 'L'), cap(P('Three: it goes to many people at once', 'Three: many people at once'))]);
  play('08', S('idea10') - 0.4, E('idea10') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.45, fy: 0.48 }, { zm: 1.25, fx: 0.36, fy: 0.37 }, { zm: 1.3, fx: 0.38, fy: 0.37 }, 0.4);
  shot(S('idea10') - 0.1, [cap('Four: it cannot be taken back', RED, { size: CAP * 1.08 })]);
  // the warning signs, on the spreadsheet at home
  play('05', S('idea11') - 0.4, E('idea11') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.3, fy: 0.35 }, { zm: 1.26, fx: 0.3, fy: 0.35 }, 0.4);
  shot(S('idea11') - 0.1, [sheet({ count: 'Thousands of names' }, 'S5')]);
  caps('idea11', [[null, 'Warning sign: a big file', RED], ['lots of names', 'Warning sign: lots of names', RED], ['and many people', P('Warning sign: many people receiving it', 'Warning sign: many receivers'), RED]]);
  // the defence
  play('03', S('idea12') - 0.4, E('idea12') + 0.3, { zm: 1.1, fx: 0.55, fy: 0.5 }, { zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.3 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, 0.4);
  shot(S('idea12') - 0.1, [sheet({}, 'M'), cap(P('Open the attachment. Read it. Then Send.', 'Open it. Read it. Then Send.'), MINT, { pre: 'The defence' })]);
  play('09', S('idea13') - 0.4, E('idea13') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.48 }, { zm: 1.12, fx: 0.48, fy: 0.42 }, { zm: 1.15, fx: 0.46, fy: 0.35 }, { zm: 1.2, fx: 0.47, fy: 0.34 }, 0.4);
  shot(S('idea13') - 0.1, [cap('Private details? Ask a colleague to check.', MINT)]);
  play('10', S('idea14') - 0.4, E('idea14') + 0.4, { zm: 1.1, fx: 0.5, fy: 0.45 }, { zm: 1.02, fx: 0.5, fy: 0.5 }, { zm: 1.15, fx: 0.69, fy: 0.2 }, { zm: 1.1, fx: 0.69, fy: 0.2 }, 0.4);
  caps('idea14', [[null, 'Big mailings: use tools made for it', MINT, { pre: 'The watchdog says' }], ['and to train', 'And train the staff', MINT]]);

  // ============================================================== REMEMBER  close1-close4  (pic13: the team around the laptop)
  const p13 = play('13', S('close1') - 0.5, K.lesson.T, { zm: 1.15, fx: 0.48, fy: 0.42 }, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.2, fx: 0.45, fy: 0.42 }, { zm: 1.2, fx: 0.45, fy: 0.42 });
  if (K.portrait) { move(p13, S('close3') - 0.3, 1.6, { fx: 0.27, fy: 0.3 }); move(p13, S('close4') - 0.3, 1.6, { fx: 0.45, fy: 0.42 }); }
  shot(S('close1') - 0.1, [cap('So remember this story', GOLD)]);
  caps('close2', [[null, 'Before you press Send, stop.', GOLD], ['Open the file', 'Open the file and check it'], ['Look at who', 'Look at who will receive it']]);
  shot(S('close3') - 0.1, [cap('Sent the wrong thing? Tell your boss right away.', MINT)]);
  shot(S('close4') - 0.1, [cap('Stop. Check another way. Tell someone.', GOLD, { size: CAP * P(1.1, 1) })]);
  shot(E('close4') + 0.3, [cap('Before you press Send, open the attachment and check it.', TXT, { size: CAP * 1.05 })]);
  void fadeOut; void UI;
}
