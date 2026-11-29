// singapore-cfo-2025 "The Second Request". Story: lessons/singapore-cfo-2025/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every beat plays on a ChatGPT picture (web/art/singapore-cfo-2025/picNN.png, see pictures.md) filling the frame, with a slow push-in or pan.
// The messages appear ON the phone screen inside pic09 (they move with the picture). Amounts, the signed paper and the bank screens sit on top.
// The video call is a tight crop on the monitor of pic14; pulling back reveals the mask (the deepfake). Phone (9:16): crops onto people, never letterboxed.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover, lesson } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1629', PAPER = '#F2EBDD', UI = '#20334A', GOLD = '#F2C46B', RED = '#FF8A80', MINT = '#7EE0C9',
    TXT = '#F6F8FB', INK = '#1d2a40', NAVY = '#22365a', SEC = '#b7c4d4';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const W_ = (id, s) => { const i = lesson.ids.indexOf(id), t = lesson.sentences[i], k = t.indexOf(s); return S(id) + dur(id) * Math.max(0, k) / t.length; };
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h) => [Math.round(w / 100 * VW * U), Math.round(h / 100 * VH * U)];
  let zc = 200;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(54, 88), OT = P(34, 60), MAC = P(66, 116);     // caption 6%+ of frame height, object text 4%+
  const CB = P([50, 95.5], [50, 96]);
  const band = (inner, maxW) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.8);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.12}px`) : ''}${tx(s, o.size || CAP, c, 800, 'text-wrap:balance')}`, (o.w || P(90, 96)) / 100 * VW * U), o.xy || CB, { anchor: o.anchor || 'b' });
  // over the phone close-up (pic09) the laptop caption sits on the left, beside the phone, not over its screen
  const pcap = (s, c = TXT, o = {}) => P(cap(s, c, { xy: [16.5, 50], w: 30, anchor: 'c', ...o }), cap(s, c, o));

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus)
  const IA = 1672 / 941;
  const SR = [0.482, 0.2, 0.643, 0.62];                       // the phone screen inside pic09 (fractions of the picture), upper part only
  let pz = 5, curPic = null;
  function pic(n, init, layers) {
    const W = VW * U, H = VH * U;
    const lay = layers ? `<div class="sc" style="position:absolute;left:0;top:0;${FONT}">${layers.map((h, k) => `<div class="ly" data-k="${k}" style="position:absolute;left:${SR[0] * 100}%;top:${SR[1] * 100}%;width:${(SR[2] - SR[0]) * 100}%;height:${(SR[3] - SR[1]) * 100}%;opacity:0;display:flex;flex-direction:column;white-space:normal;box-sizing:border-box;padding:0 .25em">${h}</div>`).join('')}</div>` : '';
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}singapore-cfo-2025/pic${n}.png" decoding="sync" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0">${lay}</div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ly: -1, dy: P(0, 0.25), ...init } });   // phone: dy lifts the faces into the top third
    const img = it.node.querySelector('img'), sc = it.node.querySelector('.sc'), ly = [...it.node.querySelectorAll('.ly')];
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H / 2 - (st.fy + st.dy) * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
      if (sc) { sc.style.width = iw + 'px'; sc.style.height = ih + 'px'; sc.style.transform = `translate(${x}px,${y}px)`; sc.style.fontSize = iw * 0.0215 + 'px';
        ly.forEach(e => { e.style.opacity = Math.max(0, 1 - Math.abs(st.ly - +e.dataset.k)); }); }
    };
    return it;
  }
  function scene(t, it, d = 0.5) { fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');

  // the chat on the phone screen (pic09): the sender, then ONE message at a time
  const em = (s, sz, c = INK, w = 800, extra = '') => `<div style="font-weight:${w};font-size:${sz}em;line-height:1.15;color:${c};${extra}">${s}</div>`;
  const head = s => `<div style="padding:.55em 0 .35em;border-bottom:.08em solid #c9c1ae">${em(s, 1, NAVY)}</div>`;
  const bub = s => `<div style="align-self:flex-start;margin-top:.6em;background:#d9f2df;border-radius:.45em;padding:.35em .5em;box-shadow:0 .08em .2em rgba(0,0,0,.15)">${em(s, 1, INK, 700)}</div>`;
  const LAY = [
    head('WhatsApp') + bub('New message'),                                  // 0 mail1
    head('Chief financial officer?') + bub('New message'),                  // 1 mail2
    head('Chief financial officer?') + bub('Join a video meeting'),         // 2 mail3
    head('Chief financial officer?') + bub('Big changes in the region'),    // 3 mail3
    head('Chief financial officer?') + bub('Contact a law firm'),           // 4 mail4
    head('New request') + bub('One more payment'),                          // 5 pay4
    head('New request') + `<div style="margin-top:.7em;text-align:center">${em('US$', 1.1, NAVY)}${em('1,400,000', 1.3, '#b23b3b')}${em('more', 1.1, NAVY)}</div>`, // 6 turn
  ];
  const PH = P({ zm: 1.4, fx: 0.56, fy: 0.47 }, { zm: 1.15, fx: 0.56, fy: 0.47 });
  const PH2 = P({ zm: 1.5, fx: 0.56, fy: 0.44 }, { zm: 1.22, fx: 0.56, fy: 0.45 });
  const phone = (ly, a = PH, b = PH2) => { const it = pic('09', { ...a, ly, dy: P(0, 0.06) }, LAY); return [it, b]; };
  // the video call: tight crop on the monitor of pic14 (the mask is out of frame)
  const CALL = P({ zm: 2.7, fx: 0.6, fy: 0.79 }, { zm: 2.3, fx: 0.6, fy: 0.78, dy: 0 }), CALL2 = P({ zm: 2.85, fx: 0.6, fy: 0.79 }, { zm: 2.45, fx: 0.6, fy: 0.78, dy: 0 });
  const MASK = P({ zm: 1.5, fx: 0.62, fy: 0.42 }, { zm: 1.25, fx: 0.6, fy: 0.45, dy: 0 });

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

  // ------------------------------------------------------------ objects (one at a time, beside the people)
  const CARD = P([34, 44], [86, 28]), CXY = P([79, 36], [50, 50]), LOW = P([79, 36], [50, 61]), MID = P([79, 36], [50, 56]);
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
  function amt(o, props = {}, box = CARD, xy = CXY) {
    const [W, H] = BX(...box);
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;box-sizing:border-box;background:rgba(8,14,26,.86);border-radius:${Math.min(W, H) * 0.06}px;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.35}px;padding:${OT * 0.6}px;white-space:normal">
      ${o.l1 ? tx(o.l1, OT * 1.05, SEC, 700) : ''}${tx(o.a, o.size || MAC * 0.95, o.c || GOLD, 800)}${o.l2 ? tx(o.l2, OT * 1.05, o.l2c || TXT, 700) : ''}${o.stamp ? stampH(o.stamp, o.sc || MINT, OT) : ''}</div>`;
    return mk(html, xy, props);
  }
  // the bank's screen: header, one line, one amount, one line; optional SEND PAYMENT button
  function bank(o, props = {}, box = CARD, xy = CXY) {
    const [W, H] = BX(...box), hb = OT * 2, p = OT * 0.6;
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.5)${o.border ? `,inset 0 0 0 ${OT * 0.2}px ${o.border}` : ''};overflow:hidden;white-space:normal;display:flex;flex-direction:column">
      <div style="flex:none;min-height:${hb}px;background:#192a40;display:flex;align-items:center;padding:${OT * 0.2}px ${p}px;gap:${OT * 0.4}px;box-sizing:border-box"><div style="flex:none;width:${OT * 0.9}px;height:${OT * 0.9}px;border-radius:${OT * 0.2}px;background:#64748B"></div>${tx(o.head || 'Online banking', OT, SEC, 700)}</div>
      <div style="flex:1;padding:${p}px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.35}px">
        ${o.l1 ? tx(o.l1, OT * 1.1, SEC, 700) : ''}${o.a ? tx(o.a, o.size || MAC * P(0.95, 0.85), GOLD, 800) : ''}${o.l2 ? tx(o.l2, OT * 1.1, o.l2c || TXT, 700) : ''}
      ${o.btn ? `<div class="btn" style="margin-top:${OT * 0.3}px;padding:${OT * 0.35}px ${OT * 0.9}px;border-radius:${OT * 0.35}px;background:${GOLD}">${tx(o.btn, OT * 1.1, INK, 800, 'letter-spacing:.03em;white-space:nowrap')}</div>` : ''}</div>
      ${o.stamp ? stampH(o.stamp, o.sc || MINT, OT) : ''}</div>`;
    return mk(html, xy, props);
  }
  // a paper: title, one big word, ink lines, signature line
  const sigSvg = `<svg width="100%" height="100%" viewBox="0 0 200 50" preserveAspectRatio="none" style="display:block"><path class="sigp" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M6 38 C20 6 30 8 34 30 S48 46 56 22 S70 6 76 30 S96 42 104 26 C112 12 120 36 132 28 S160 18 194 30" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/></svg>`;
  function paper(o, props = {}, box = CARD, xy = CXY) {
    const [W, H] = BX(...box), p = Math.min(W, H) * 0.07, f = OT;
    let ink = ''; for (let i = 0; i < 10; i++) ink += `<div style="height:${f * 0.28}px;width:${i % 4 === 3 ? 55 : 92 - (i * 7) % 18}%;margin:${f * 0.32}px 0;border-radius:${f}px;background:#d6cfbf"></div>`;
    const html = `<div style="position:relative;width:${W}px;height:${H}px;background:${PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column">
      <div style="border-bottom:${Math.max(3, f * 0.09)}px solid ${NAVY};padding-bottom:${f * 0.3}px">${tx(o.title, f * 1.1, NAVY, 800)}</div>
      <div style="margin-top:${f * 0.5}px;padding:${f * 0.2}px ${f * 0.45}px;border-left:${f * 0.22}px solid #8a5a1a;background:rgba(255,255,255,.45)">${tx(o.big, f * P(1.25, 1.05), '#8a5a1a', 800, 'letter-spacing:.04em')}</div>
      <div style="flex:1;min-height:0;overflow:hidden;margin:${f * 0.3}px 0">${ink}</div>
      <div style="display:flex;align-items:flex-end;gap:${f * 0.5}px;height:${f * 2.1}px">${tx('Signature', f, '#5b6b80', 700)}<div style="flex:1;position:relative;height:100%;border-bottom:${Math.max(3, f * 0.08)}px solid #53657d"><div style="position:absolute;left:4%;right:8%;bottom:${f * 0.15}px;height:85%">${sigSvg}</div></div></div></div>`;
    return mk(html, xy, props);
  }

  // ============================================================== THE NUMBER  open1-open5  (pic01: the director, calm)
  const p01a = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.15, fx: 0.47, fy: 0.36 }));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('open3') - 0.4, P({ zm: 1.1, fx: 0.45, fy: 0.42 }, { zm: 1.22, fx: 0.47, fy: 0.34 }));
  const a499 = amt({ l1: 'Sent by one finance director', a: P('US$499,000', 'US$<br>499,000') });
  shot(S('open1') - 0.2, [a499]);
  add(S('open2') + 0.2, cap('After one video meeting', GOLD));
  const p14a = scene(S('open3') - 0.4, pic('14', CALL));
  drift(p14a, S('open3'), dur('open3'), CALL2);
  const cNR = cap('The chief executive was not real.', RED), cNO = cap('Neither were the others.', RED);
  shot(S('open3') - 0.1, [cNR]); swap(W_('open3', 'Neither'), cNR, cNO);
  const p01b = scene(S('open4') - 0.4, pic('01', P({ zm: 1.1, fx: 0.45, fy: 0.42 }, { zm: 1.2, fx: 0.47, fy: 0.36 })));
  drift(p01b, S('open4'), E('open5') - S('open4') + 1, P({ zm: 1.2, fx: 0.47, fy: 0.38 }, { zm: 1.3, fx: 0.47, fy: 0.34 }));
  shot(S('open4') - 0.1, [cap('This time, police held the money.', MINT)]);
  shot(S('open5') - 0.1, [cap('The Second Request', TXT, { pre: 'A true story', size: CAP * 1.12 })]);

  // ============================================================== A NORMAL WEEK  place1-mail5  (pic02 coffee, pic09 the phone)
  const p02 = scene(S('place1') - 0.5, pic('02', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.47, fy: 0.42 })));
  drift(p02, S('place1'), E('place3') - S('place1'), P({ zm: 1.12, fx: 0.42, fy: 0.42 }, { zm: 1.2, fx: 0.4, fy: 0.4 }));
  shot(S('place1') - 0.2, [cap('Singapore, March 2025', GOLD)]);
  const cFD = cap('A finance director'), cMN = cap('A big company, in many countries');
  shot(S('place2') - 0.1, [cFD]); swap(W_('place2', 'That is a big'), cFD, cMN);
  shot(S('place3') - 0.1, [cap('Paying bills, sending money')]);
  move(p02, E('place3') - 1.2, 1.4, P({ zm: 1.7, fx: 0.46, fy: 0.72 }, { zm: 1.7, fx: 0.46, fy: 0.68 }));   // push in on the phone in her hand
  const [p09a, PHb] = phone(-1);
  scene(S('mail1') - 0.3, p09a, 0.4);
  drift(p09a, S('mail1'), E('mail4') - S('mail1'), PHb);
  set(p09a, W_('mail1', 'a message') - 0.1, { ly: 0 });
  to(p09a, S('mail2') + 0.2, 0.35, { ly: 1 }); to(p09a, S('mail3') + 0.1, 0.35, { ly: 2 }); to(p09a, W_('mail3', 'It is about') - 0.2, 0.35, { ly: 3 });
  to(p09a, W_('mail4', 'contact') - 0.2, 0.35, { ly: 4 });
  const c24 = pcap('24 March', GOLD), cWA = pcap('A chat app on the phone');
  shot(S('mail1') - 0.1, [c24]); swap(W_('mail1', 'WhatsApp'), c24, cWA);
  shot(S('mail2') - 0.1, [pcap('The person in charge of the money?', GOLD)]);
  shot(S('mail3') - 0.1, [pcap('An invitation to a video meeting')]);
  shot(S('mail4') - 0.1, [pcap('Someone from a law firm?', GOLD)]);
  const p01c = scene(S('mail5') - 0.4, pic('01', P({ zm: 1.05, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.47, fy: 0.34 })));
  drift(p01c, S('mail5'), dur('mail5'), P({ zm: 1.12, fx: 0.42, fy: 0.42 }, { zm: 1.26, fx: 0.47, fy: 0.32 }));
  const agr = paper({ title: 'Agreement', big: 'CONFIDENTIAL' });
  const cSec = cap('Confidential means secret'), cSign = cap('The director signs a promise', GOLD);
  shot(S('mail5') - 0.1, [agr, cSec]); swap(W_('mail5', 'The director signs'), cSec, cSign);
  to(agr, W_('mail5', 'The director signs') + 0.2, 1.2, { sig: 1 }, 'linear');

  // ============================================================== THE MEETING  vid1-vid3  (pic05 alone in the meeting room, pic14 the screen)
  const p05a = scene(S('vid1') - 0.5, pic('05', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.4 })));
  drift(p05a, S('vid1'), E('vid2') - S('vid1'), P({ zm: 1.16, fx: 0.52, fy: 0.42 }, { zm: 1.22, fx: 0.52, fy: 0.38 }));
  const c25 = cap('25 March', GOLD), cMoved = cap('The meeting is moved to today');
  shot(S('vid1') - 0.1, [c25]); swap(W_('vid1', 'the meeting is moved'), c25, cMoved);
  shot(S('vid2') - 0.1, [cap('On Zoom, a video-call program')]);
  const p14b = scene(S('vid3') - 0.4, pic('14', CALL));
  drift(p14b, S('vid3'), dur('vid3') + 0.5, CALL2);
  const cCE = cap('The chief executive?', GOLD), cOth = cap('And other executives?', GOLD);
  shot(S('vid3') - 0.1, [cCE]); swap(W_('vid3', 'and others'), cCE, cOth);

  // ============================================================== THE PAYMENT  pay1-pay4  (pic08 at the finance workstation)
  const p08a = scene(S('pay1') - 0.5, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.4, fy: 0.36 })));
  drift(p08a, S('pay1'), E('pay3') - S('pay1'), P({ zm: 1.1, fx: 0.42, fy: 0.45 }, { zm: 1.1, fx: 0.4, fy: 0.34 }));
  const b1 = bank({ l1: 'From: the company account at HSBC', a: P('US$499,000', 'US$<br>499,000'), btn: 'SEND PAYMENT' }, {}, CARD, MID);
  shot(S('pay1') - 0.1, [b1, cap('26 March', GOLD)]);
  to(b1, F('pay1', 0.72), 0.15, { pr: 1 });
  const b2 = bank({ l1: 'Payment sent', a: P('Over US$499,000', 'Over US$<br>499,000'), l2: 'To: an account in Singapore' }, {}, CARD, LOW);
  shot(S('pay2') - 0.1, [b2]);
  const b3 = bank({ head: 'The account in Singapore', a: 'Almost all of it', l2: 'To: accounts in Hong Kong', l2c: RED }, {}, CARD, MID);
  shot(S('pay3') - 0.1, [b3, cap('Singapore → Hong Kong', GOLD)]);
  const [p09b, PHb2] = phone(5);
  scene(S('pay4') - 0.4, p09b);
  drift(p09b, S('pay4'), E('turn') - S('pay4'), P({ zm: 1.75, fx: 0.56, fy: 0.42 }, { zm: 1.35, fx: 0.56, fy: 0.43 }));
  const c27 = pcap('27 March', GOLD), cNew = pcap('A new request', GOLD);
  shot(S('pay4') - 0.1, [c27]); swap(W_('pay4', 'a new request'), c27, cNew);

  // ============================================================== YOUR TURN  (the second request on her phone)
  to(p09b, S('turn') - 0.2, 0.4, { ly: 6 });
  const cMore = pcap('US$1.4 million more', RED), cYou = pcap('What would you do?', TXT, { pre: 'Your turn' });
  shot(S('turn') - 0.1, [cMore]); swap(W_('turn', 'Now stop'), cMore, cYou);

  // ============================================================== THE CALL TO THE BANK  act1-act5  (pic10 on the phone)
  const p10a = scene(S('act1') - 0.5, pic('10', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.38, fy: 0.36 })));
  drift(p10a, S('act1'), E('act5') - S('act1'), P({ zm: 1.12, fx: 0.48, fy: 0.42 }, { zm: 1.1, fx: 0.38, fy: 0.33 }));
  shot(S('act1') - 0.2, [cap('The second request showed it was a scam.', RED)]);
  shot(S('act2') - 0.1, [cap('The director warns the bank, HSBC', MINT)]);
  shot(S('act3') - 0.1, [cap('The bank tells the police Anti-Scam Centre')]);
  const c28 = cap('28 March', GOLD), cTwo = cap('Singapore and Hong Kong police work together');
  shot(S('act4') - 0.1, [c28]); swap(W_('act4', 'the police in Singapore'), c28, cTwo);
  const hk = amt({ l1: 'All the money that reached Hong Kong', a: 'Held', c: MINT }, {}, CARD, LOW);
  const cHK = cap(P("Hong Kong's anti-deception centre", 'Anti-deception centre'));
  shot(S('act5') - 0.1, [cHK]); add(W_('act5', 'held all') - 0.1, hk);
  const sg = amt({ l1: 'Left in the first account', a: 'Over $5,000', l2: 'Taken by Singapore police', l2c: MINT }, {}, CARD, LOW);
  shot(W_('act5', 'Singapore police'), [sg]);

  // ============================================================== THE TRUTH  rev1-rev4  (pic14: the camera pulls back from the screen to the mask)
  const p14c = scene(S('rev1') - 0.4, pic('14', CALL));
  shot(S('rev1') - 0.1, [cap('But who was on that video call?', GOLD)]);
  move(p14c, S('rev2') - 0.2, 2.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }));
  drift(p14c, S('rev2') + 2.3, E('rev3') - S('rev2') - 2.3, MASK);
  const cDF = cap('A deepfake', RED, { size: CAP * 1.15 }), cCM = cap('A fake face or video, made by computer', RED);
  shot(S('rev2') - 0.1, [cDF]); swap(W_('rev2', 'A deepfake is'), cDF, cCM);
  shot(S('rev3') - 0.1, [cap('It pretended to be the chief executive, and others', RED)]);
  const p08b = scene(S('rev4') - 0.4, pic('08', P({ zm: 1.4, fx: 0.7, fy: 0.45 }, { zm: 1.15, fx: 0.62, fy: 0.45 })));
  drift(p08b, S('rev4'), dur('rev4'), P({ zm: 1.5, fx: 0.7, fy: 0.45 }, { zm: 1.22, fx: 0.62, fy: 0.45 }));
  const bR = bank({ head: 'The account in Singapore', l1: 'Who ran it?', a: 'The scammers', size: MAC * P(0.85, 0.75), border: RED }, {}, P([34, 44], [86, 26]), P([72, 38], [50, 50]));
  shot(S('rev4') - 0.1, [bR, cap('The first account was theirs too', RED)]);

  // ============================================================== HOW IT ENDED  end1-end3  (pic10 again, closer)
  const p10b = scene(S('end1') - 0.4, pic('10', P({ zm: 1.15, fx: 0.42, fy: 0.38 }, { zm: 1.05, fx: 0.38, fy: 0.32 })));
  drift(p10b, S('end1'), E('end3') - S('end1'), P({ zm: 1.25, fx: 0.42, fy: 0.35 }, { zm: 1.1, fx: 0.38, fy: 0.3 }));
  const a2 = amt({ l1: 'Money traced and held', a: '2 days', l2: 'after the payment' }, {}, CARD, LOW);
  shot(S('end1') - 0.1, [a2]);
  const a1 = amt({ l1: 'The bank was warned', a: '1 day', l2: 'after the payment' }, {}, CARD, LOW);
  shot(S('end2') - 0.1, [a1, cap('Warned fast', MINT)]);
  shot(S('end3') - 0.1, [cap('The police said: the investigation goes on')]);

  // ============================================================== WHAT WAS THE TRICK  trick1-trick3
  const p05b = scene(S('trick1') - 0.4, pic('05', P({ zm: 1.1, fx: 0.5, fy: 0.42 }, { zm: 1.15, fx: 0.5, fy: 0.38 })));
  drift(p05b, S('trick1'), dur('trick1') + 0.6, P({ zm: 1.2, fx: 0.5, fy: 0.4 }, { zm: 1.22, fx: 0.5, fy: 0.36 }));
  shot(S('trick1') - 0.1, [cap('So what was the trick?', GOLD, { size: CAP * 1.1 })]);
  const [p09c] = phone(2);
  scene(S('trick2') - 0.3, p09c, 0.35); drift(p09c, S('trick2'), 3, PH2);
  shot(S('trick2') - 0.1, [pcap('A private message from a boss')]);
  const tP = W_('trick2', 'A secret paper') - 0.2;
  const p01d = scene(tP, pic('01', P({ zm: 1.05, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.47, fy: 0.34 })), 0.35);
  const agr2 = paper({ title: 'Agreement', big: 'CONFIDENTIAL' }, { sig: 1 });
  shot(tP, [agr2, cap('A secret paper', GOLD)]);
  const tV = W_('trick2', 'Then a video') - 0.2;
  const p14d = scene(tV, pic('14', CALL), 0.35); drift(p14d, tV, E('trick2') - tV, CALL2);
  const cVC = cap('A video call with faces'), cMR = cap('Each step makes the next feel more real', GOLD);
  shot(tV, [cVC]); swap(W_('trick2', 'Each step'), cVC, cMR);
  move(p14d, S('trick3') - 0.3, 2.0, MASK);
  shot(S('trick3') - 0.1, [cap('A face on a screen is no longer proof.', RED)]);

  // ============================================================== ONE CHECK  back1-back6 (imagined)
  const [p09d] = phone(2);
  scene(S('back1') - 0.4, p09d); drift(p09d, S('back1'), E('back2') - S('back1'), PH2);
  shot(S('back1') - 0.1, [pcap('Imagine: back to 24 March', GOLD)]);
  const cSame = pcap('The same message arrives'), cStop = pcap('Before any meeting, the director stops.', MINT);
  shot(S('back2') - 0.1, [cSame]); swap(W_('back2', 'But before'), cSame, cStop);
  const p19a = scene(S('back3') - 0.4, pic('19', P({ zm: 1.05, fx: 0.5, fy: 0.45 }, { zm: 1.15, fx: 0.52, fy: 0.4 })));
  drift(p19a, S('back3'), dur('back3'), P({ zm: 1.15, fx: 0.55, fy: 0.5 }, { zm: 1.25, fx: 0.56, fy: 0.45 }));
  const cReal = cap('The director calls the real chief financial officer'), cKnown = cap('On a number the company already has', MINT);
  shot(S('back3') - 0.1, [cReal]); swap(W_('back3', 'on a number'), cReal, cKnown);
  const p16a = scene(S('back4') - 0.4, pic('16', P({ zm: 1.1, fx: 0.4, fy: 0.42 }, { zm: 1.15, fx: 0.35, fy: 0.36 })));
  drift(p16a, S('back4'), E('back5') - S('back4'), P({ zm: 1.2, fx: 0.38, fy: 0.38 }, { zm: 1.25, fx: 0.35, fy: 0.34 }));
  shot(S('back4') - 0.1, [cap('“Did you ask me to join a secret video meeting?”')]);
  shot(S('back5') - 0.1, [cap('“No. I sent no message.”', MINT, { size: CAP * 1.1 })]);
  move(p16a, S('back6') - 0.3, dur('back6') + 0.5, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.38, fy: 0.4 }));
  const cOne = cap('One call, before the first payment', MINT), cOver = cap('The trick is over.', MINT, { size: CAP * 1.1 });
  shot(S('back6') - 0.1, [cOne]); swap(W_('back6', 'And the trick'), cOne, cOver);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea14
  const p19b = scene(S('idea1') - 0.6, pic('19', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.4 })));
  drift(p19b, S('idea1') - 0.6, dur('idea1') + 1.2, P({ zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1.16, fx: 0.5, fy: 0.38 }));
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD)]);
  const p14e = scene(S('idea2') - 0.4, pic('14', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 })));
  drift(p14e, S('idea2'), E('idea3') - S('idea2'), MASK);
  const cDI = cap('Digital impersonation', GOLD, { pre: 'Singapore police called it', size: CAP * P(1.15, 0.95) }), cPR = cap('Pretending to be a real person, with a computer');
  shot(S('idea2') - 0.1, [cDI]); swap(W_('idea2', 'That means'), cDI, cPR);
  const cBoss = cap('Someone senior: a boss', RED), cLaw = cap('Or a lawyer', RED);
  shot(S('idea3') - 0.1, [cBoss]); swap(W_('idea3', 'or a lawyer'), cBoss, cLaw);
  const p08c = scene(S('idea4') - 0.4, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.4, fy: 0.36 })));
  drift(p08c, S('idea4'), E('idea5') - S('idea4'), P({ zm: 1.1, fx: 0.42, fy: 0.45 }, { zm: 1.1, fx: 0.4, fy: 0.34 }));
  shot(S('idea4') - 0.1, [cap('The goal: make you send money', RED)]);
  const fbi = amt({ l1: 'Business email compromise', a: 'Almost<br>US$3 billion', l2: 'lost in 2024 (FBI reports)', size: MAC * P(0.9, 0.85) }, {}, CARD, LOW);
  const cFake = cap('Faking a boss to get a payment');
  shot(S('idea5') - 0.1, [cFake]); shot(W_('idea5', 'In twenty'), [fbi]);
  const p14f = scene(S('idea6') - 0.4, pic('14', CALL));
  move(p14f, S('idea6'), 2.2, MASK);
  shot(S('idea6') - 0.1, [cap('A computer can fake a face on a video call', RED)]);
  // the four steps, each on its own picture
  const p05c = scene(S('idea7') - 0.4, pic('05', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.5, fy: 0.4 })));
  drift(p05c, S('idea7'), dur('idea7') + 0.4, P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.16, fx: 0.5, fy: 0.38 }));
  shot(S('idea7') - 0.1, [cap('Here, the trick had four steps', GOLD)]);
  const [p09e] = phone(2);
  scene(S('idea8') - 0.3, p09e, 0.35); drift(p09e, S('idea8'), dur('idea8'), PH2);
  shot(S('idea8') - 0.1, [pcap('One: a private message from a boss')]);
  const p01e = scene(S('idea9') - 0.3, pic('01', P({ zm: 1.05, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.47, fy: 0.34 })), 0.35);
  drift(p01e, S('idea9'), dur('idea9'), P({ zm: 1.1, fx: 0.42, fy: 0.43 }, { zm: 1.25, fx: 0.47, fy: 0.32 }));
  shot(S('idea9') - 0.1, [paper({ title: 'Agreement', big: 'CONFIDENTIAL' }, { sig: 1 }), cap('Two: keep it secret')]);
  const p14g = scene(S('idea10') - 0.3, pic('14', CALL), 0.35); drift(p14g, S('idea10'), dur('idea10'), CALL2);
  shot(S('idea10') - 0.1, [cap('Three: faces that seem to be your bosses')]);
  const [p09f] = phone(6, P({ zm: 1.6, fx: 0.56, fy: 0.42 }, { zm: 1.3, fx: 0.56, fy: 0.43 }));
  scene(S('idea11') - 0.3, p09f, 0.35); drift(p09f, S('idea11'), dur('idea11'), P({ zm: 1.7, fx: 0.56, fy: 0.42 }, { zm: 1.36, fx: 0.56, fy: 0.43 }));
  shot(S('idea11') - 0.1, [pcap('Four: send money, then more', RED)]);
  // the warning signs: one sign, one picture, at the word
  const tW1 = W_('idea12', 'secrecy') - 0.2, tW2 = W_('idea12', 'senior') - 0.2, tW3 = W_('idea12', 'a big payment') - 0.2, tW4 = W_('idea12', 'another request') - 0.2;
  const p01f = scene(S('idea12') - 0.3, pic('01', P({ zm: 1.05, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.47, fy: 0.34 })), 0.35);
  shot(S('idea12') - 0.1, [cap('The warning signs', GOLD)]);
  shot(tW1, [paper({ title: 'Agreement', big: 'CONFIDENTIAL' }, { sig: 1 }), cap('Secrecy', RED)]);
  const p14h = scene(tW2, pic('14', CALL), 0.3); drift(p14h, tW2, tW3 - tW2, CALL2);
  shot(tW2, [cap('Senior people on a screen', RED)]);
  const p08d = scene(tW3, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.4, fy: 0.36 })), 0.3);
  shot(tW3, [bank({ l1: 'New payment', a: P('US$499,000', 'US$<br>499,000') }, {}, CARD, LOW), cap('A big payment', RED)]);
  const [p09g] = phone(6, P({ zm: 1.6, fx: 0.56, fy: 0.42 }, { zm: 1.3, fx: 0.56, fy: 0.43 }));
  scene(tW4, p09g, 0.3);
  shot(tW4, [pcap('Another request', RED)]);
  const p19c = scene(S('idea13') - 0.4, pic('19', P({ zm: 1.05, fx: 0.5, fy: 0.45 }, { zm: 1.15, fx: 0.52, fy: 0.4 })));
  drift(p19c, S('idea13'), dur('idea13'), P({ zm: 1.15, fx: 0.55, fy: 0.5 }, { zm: 1.25, fx: 0.56, fy: 0.45 }));
  shot(S('idea13') - 0.1, [cap(P('The defence: check another way, on a number you already know', 'Defence: check on a number you know'), MINT)]);
  const p10c = scene(S('idea14') - 0.4, pic('10', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.38, fy: 0.36 })));
  drift(p10c, S('idea14'), dur('idea14') + 0.5, P({ zm: 1.1, fx: 0.48, fy: 0.42 }, { zm: 1.25, fx: 0.38, fy: 0.33 }));
  const cBank = cap('Money gone? Call your bank at once', MINT), cPol = cap('And tell the police', MINT);
  shot(S('idea14') - 0.1, [cBank]); swap(W_('idea14', 'tell the police'), cBank, cPol);
  const ss = amt({ l1: 'ScamShield helpline, Singapore', a: '1799', size: MAC * 1.6 }, {}, CARD, LOW);
  shot(W_('idea14', 'In Singapore') - 0.1, [ss]);

  // ============================================================== REMEMBER  close1-close3  (pic20: she tells her colleague)
  const p20 = scene(S('close1') - 0.5, pic('20', P({ zm: 1.2, fx: 0.5, fy: 0.42 }, { zm: 1.1, fx: 0.48, fy: 0.46, dy: 0 })));
  drift(p20, S('close1'), K.lesson.T - S('close1'), P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.02, fx: 0.52, fy: 0.5 }));
  shot(S('close1') - 0.1, [cap('A face on a screen can be fake.', RED)]);
  shot(S('close2') - 0.1, [cap(P('Asked for money? Check on a number you already know.', 'Asked for money? Check on a known number.'), MINT)]);
  shot(S('close3') - 0.1, [cap('Stop. Check another way. Tell someone.', GOLD, { size: CAP * P(1.1, 1) })]);
}
