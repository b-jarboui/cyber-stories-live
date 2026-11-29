// ubiquiti-2015 "The Mailbox That Moved Forty-Six Million". Story: lessons/ubiquiti-2015/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every chapter plays on a ChatGPT picture (web/art/ubiquiti-2015/picNN.png, see pictures.md) filling the frame, with a slow push-in or pan.
// On top, one at a time: the email (its sender strip peels off to show "Impersonated sender"), the payment authorisation with its
// counter, the receiving account, the money bar, the staff setting, the two-person approval, and short captions.
// Laptop: cards sit over the monitor or the window, beside the person. Phone (9:16): the picture is cropped onto the person
// (top of frame), the card sits in the middle band, the caption at the bottom.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover, lesson } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1526', SURF = '#182C43', TXT = '#F6F8FB', SEC = '#A9BCD0', BLUE = '#589CDA', GOLD = '#F2C46B', RED = '#FF8A80', GRN = '#7EE0C9',
    INK = '#16243a', FIELD = '#0f2034', OKG = '#55C9A0';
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
  const CAP = P(54, 88), OT = P(34, 60), MAC = P(104, 100);   // caption 6%+ of frame height, object text 4%+
  const CB = P([50, 95.5], [50, 96]);
  const band = (inner, maxW) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.8);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.12}px`) : ''}${tx(s, o.size || CAP, c, 800)}`, (o.w || P(90, 96)) / 100 * VW * U), o.xy || CB, { anchor: o.anchor || 'b' });

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus)
  const IA = 1672 / 941;
  let pz = 5, curPic = null;
  function pic(n, init) {
    const W = VW * U, H = VH * U;
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}ubiquiti-2015/pic${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  function scene(t, it, d = 0.5) { fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');
  const fr = (l, p) => P(l, p);                       // a framing: laptop {zm,fx,fy}, phone {zm,fx,fy}
  const z = (zm, fx, fy) => ({ zm, fx, fy });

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

  // every card binds a few props: [data-k] opacity, [data-n] a whole number, [data-peel] the sender strip peeling off
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { props }), q = s => [...it.node.querySelectorAll(s)];
    const ks = q('[data-k]'), ns = q('[data-n]'), pe = q('[data-peel]');
    if (ks.length || ns.length || pe.length) it.fn = (t, st) => {
      ks.forEach(e => { const v = st[e.dataset.k]; if (v !== undefined) e.style.opacity = Math.max(0, Math.min(1, v)); });
      ns.forEach(e => { const v = st[e.dataset.n]; if (v !== undefined) e.textContent = Math.round(v); });
      pe.forEach(e => { const v = st[e.dataset.peel]; if (v !== undefined) e.style.transform = `translate(${v * +e.dataset.px}px,${v * +e.dataset.py}px) rotate(${v * +e.dataset.deg}deg)`; });
    };
    return it;
  }
  // the card slot: over the monitor / window on the laptop (right side), middle band on the phone
  const CARD = P([44, 58], [92, 36]), CXY = P([73, 42], [50, 49]);
  const card = (html, props = {}, b = CARD, xy = CXY) => { const [W, H] = BX(...b); const it = mk(html(W, H), xy, props); it.W = W; it.H = H; return it; };
  const bars = (n, lh, col = '#b9c5d4') => Array.from({ length: n }, (_, i) => `<div style="height:${lh * 0.34}px;width:${[92, 78, 86, 64, 90, 72][i % 6]}%;margin-bottom:${lh * 0.5}px;border-radius:${lh}px;background:${col}"></div>`).join('');
  const layers = (arr, key, extra = '') => `<div style="display:grid;${extra}">${arr.map((h, i) => `<div data-k="${key}${i}" style="grid-area:1/1">${h}</div>`).join('')}</div>`;
  const bankIc = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="flex:none"><path d="M12 2 L22 7 V9 H2 V7Z M4 10 H7 V18 H4Z M10.5 10 H13.5 V18 H10.5Z M17 10 H20 V18 H17Z M2 19 H22 V22 H2Z" fill="${c}"/></svg>`;
  const tick = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" style="flex:none"><circle cx="12" cy="12" r="11" fill="${c}"/><path d="M6.5 12.5 L10.5 16.5 L17.5 8.5" fill="none" stroke="#0b1526" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const gear = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" style="flex:none"><g fill="${c}"><circle cx="20" cy="20" r="11"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="17" y="3" width="6" height="9" rx="1.5" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="${SURF}"/></svg>`;
  const surf = (W, H, inner, extra = '') => `<div style="position:relative;width:${W}px;height:${H}px;background:${SURF};border-radius:${Math.min(W, H) * 0.04}px;box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 0 0 3px #2c4a6c;overflow:hidden;white-space:normal;box-sizing:border-box;${extra}">${inner}</div>`;
  const HEADH = () => OT * 1.18 + OT * 0.7;
  const head = (W, s, ic = bankIc) => `<div style="flex:none;height:${HEADH()}px;background:#13243a;display:flex;align-items:center;gap:${OT * 0.45}px;padding:0 ${W * 0.045}px;box-sizing:border-box">${ic(OT * 1.1, BLUE)}${tx(s, OT, TXT, 800, 'white-space:nowrap')}</div>`;

  // ------------------------------------------------------------ the email: sender strip (peels off to "Impersonated sender"), the message below
  // props: pe (peel), dt (date chip), n0..n2 (sender names), m0.. (message: m0 = unread lines, then the sentences)
  function mailHtml(W, H, o) {
    const port = K.portrait, hh = H * P(0.32, 0.36), pad = W * 0.05, f = OT * P(1.35, 1.05);
    const names = layers(o.names.map(s => tx(s, OT * P(1.3, 1), TXT, 800, 'white-space:nowrap')), 'n');
    const chip = s => `<div data-k="dt" style="display:inline-block;flex:none;background:${GOLD};border-radius:${OT * 0.25}px;padding:${OT * 0.08}px ${OT * 0.4}px">${tx(s, OT * P(0.95, 0.95), INK, 800, 'white-space:nowrap')}</div>`;
    const from = tx('From:', OT * P(1, 0.95), SEC, 700, 'flex:none');
    const strip = port
      ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:${OT * 0.3}px">${from}${o.date ? chip(o.date) : ''}</div>${names}`
      : `<div style="display:flex;align-items:baseline;gap:${OT * 0.4}px">${from}${names}</div>${o.date ? `<div style="margin-top:${OT * 0.25}px">${chip(o.date)}</div>` : ''}`;
    const body = [`<div style="width:${W * 0.8}px">${bars(4, f * 1.1, '#c3cfdd')}</div>`, ...o.lines.map(s => tx(s, f, INK, 800))];
    return `<div style="position:relative;width:${W}px;height:${H}px;background:#E9EEF4;border-radius:${Math.min(W, H) * 0.04}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal">
      <div style="position:absolute;left:0;right:0;top:0;height:${hh}px;background:#2a1418;border-bottom:${OT * 0.12}px solid ${RED};box-sizing:border-box;display:flex;align-items:center;padding-left:${pad}px">
        ${tx(P('Impersonated sender', 'Impersonated<br>sender'), OT * P(1.3, 1.05), RED, 800)}</div>
      <div data-peel="pe" data-px="${W * 0.86}" data-py="${-hh * 0.35}" data-deg="7" style="position:absolute;left:0;right:0;top:0;height:${hh}px;transform-origin:0 100%;background:${SURF};border-left:${W * 0.016}px solid ${BLUE};box-shadow:0 10px 30px rgba(0,0,0,.45);box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;padding:0 ${pad}px">${strip}</div>
      <div style="position:absolute;left:${W * 0.07}px;right:${W * 0.07}px;top:${hh}px;bottom:0;display:grid;align-items:center;justify-items:center;text-align:center">
        ${body.map((h, i) => `<div data-k="m${i}" style="grid-area:1/1">${h}</div>`).join('')}</div></div>`;
  }
  const mail = (names, date, lines, props = {}) => card((W, H) => mailHtml(W, H, { names, date, lines }),
    { pe: 0, dt: 1, ...Object.fromEntries(names.map((_, i) => ['n' + i, i ? 0 : 1])), ...Object.fromEntries([0, ...lines.map((_, i) => i + 1)].map(i => ['m' + i, i ? 0 : 1])), ...props });
  const mShow = (it, t, n, k, d = 0.3) => { const p = {}; for (let i = 0; i <= n; i++) p['m' + i] = i === k ? 1 : 0; to(it, t, d, p); };
  const STORY = ['Hello.', 'We are buying a company.', 'Please send the payments for this deal.'];
  const m3 = o => ({ m0: 0, m1: 0, m2: 0, m3: 1, ...o });

  // ------------------------------------------------------------ the payment authorisation (the same object all through the film)
  // props: btn (button), pr (pressed), sent ("Payment sent"), zr ("Amount sent: $0"), cn (counter), n (its number)
  const BT = P([0.7, 0.92], [0.63, 0.93]);
  function payHtml(W, H, o = {}) {
    const port = K.portrait, pad = W * 0.05;
    const fld = (top, h, lab, val) => `<div style="position:absolute;left:${pad}px;right:${pad}px;top:${H * top}px;height:${H * h}px;border-radius:${OT * 0.3}px;background:${FIELD};box-shadow:inset 0 0 0 3px #2a4566;display:flex;${port ? 'flex-direction:column;justify-content:center' : 'align-items:center'};gap:${OT * (port ? 0 : 0.6)}px;padding:0 ${OT * 0.5}px;box-sizing:border-box;white-space:nowrap">${tx(lab, OT, SEC, 700, port ? '' : `flex:none;width:${OT * 2.4}px`)}${tx(val, OT * P(1.15, 1), TXT, 800)}</div>`;
    const bx = `position:absolute;left:${W * 0.07}px;right:${W * 0.07}px;top:${H * BT[0]}px;height:${H * (BT[1] - BT[0])}px;border-radius:${H * 0.04}px;display:flex;align-items:center;justify-content:center;gap:${OT * 0.4}px;text-align:center;box-sizing:border-box`;
    const ok = `background:#12352d;border:${OT * 0.12}px solid ${OKG}`;
    const fields = port ? `<div style="position:absolute;left:${pad}px;right:${pad}px;top:${H * 0.255}px;height:${H * 0.17}px;border-radius:${OT * 0.3}px;background:${FIELD};box-shadow:inset 0 0 0 3px #2a4566;display:flex;align-items:center;justify-content:center;white-space:nowrap">${tx(o.to || 'Receiving company', OT * 0.98, TXT, 800)}</div>`
      : fld(0.2, 0.15, 'From', 'Hong Kong account') + fld(0.38, 0.15, 'To', o.to || 'Receiving company');
    return surf(W, H, `<div style="position:absolute;left:0;right:0;top:0">${head(W, 'Payment')}</div>` + fields +
      `<div data-k="cn" style="position:absolute;left:0;right:0;top:${H * P(0.555, 0.455)}px;text-align:center">${tx(`Transfer <span data-n="n">1</span> of 14`, OT, GOLD, 800)}</div>
      <div data-k="btn" style="${bx};background:${BLUE};box-shadow:0 ${H * 0.012}px 0 #2f6aa0">${tx('Authorise payment', OT * P(1.35, 1), '#fff', 800, 'white-space:nowrap')}<div data-k="pr" style="position:absolute;inset:0;border-radius:inherit;background:rgba(0,0,0,.28)"></div></div>
      <div data-k="sent" style="${bx};${ok}">${tick(OT * 1.1, OKG)}${tx('Payment sent', OT * P(1.35, 1), OKG, 800, 'white-space:nowrap')}</div>
      <div data-k="zr" style="${bx};${ok}">${tx('Amount sent: $0', OT * P(1.35, 1), OKG, 800, 'white-space:nowrap')}</div>`);
  }
  const pay = (o = {}, props = {}) => card((W, H) => payHtml(W, H, o), { btn: 1, pr: 0, sent: 0, zr: 0, cn: 0, n: 1, ...props });
  const curSvg = s => `<svg width="${s * 0.68}" height="${s}" viewBox="0 0 17 25"><path d="M1 1 L1 20 L6 15.5 L9.5 23.5 L13 22 L9.5 14 L16 14 Z" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
  const btnUV = it => [it.init.u + it.W * 0.12 / U, it.init.v - ((BT[0] + BT[1]) / 2 - 0.5) * it.H / U];
  const pointer = (it, far = 1) => { const [bu, bv] = btnUV(it); return el(curSvg(P(60, 90)), { u: bu + far * P(1.6, 1.6), v: bv - far * P(0.9, 1.1), z: 900, anchor: 'tl' }); };
  const moveTo = (pt, it, t, d = 0.9, k = 0) => { const [bu, bv] = btnUV(it); to(pt, t, d, { u: bu + k * P(0.9, 0.7), v: bv - k * P(0.5, 0.6) }, 'out'); };
  const click = (pt, it, t) => { to(pt, t, 0.1, { s: 0.85 }); to(pt, t + 0.12, 0.12, { s: 1 }); set(it, t, { pr: 1 }); set(it, t + 0.16, { pr: 0, btn: 0, sent: 1 }); };

  // ------------------------------------------------------------ the receiving account, zoomed in on its "To" field
  const benef = val => card((W, H) => surf(W, H, `<div style="display:flex;flex-direction:column;height:100%">${head(W, 'Payment')}
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:${OT * 0.25}px;margin:${H * 0.07}px ${W * 0.05}px;border-radius:${OT * 0.4}px;background:${FIELD};box-shadow:inset 0 0 0 ${OT * 0.13}px ${GOLD},0 0 0 ${OT * 0.3}px rgba(242,196,107,.18);padding:0 ${OT * 0.7}px">
      ${tx('To', OT * P(1.1, 1), SEC, 800)}${tx(val, OT * P(1.5, 1.1), TXT, 800)}</div></div>`));

  // ------------------------------------------------------------ the one money bar: $46.7 million, slices cut from it (end3, end4)
  function barHtml(W, H) {
    const pad = W * 0.06, bw = W - 2 * pad, bh = H * 0.13;
    const sl = (k, x, w, bg) => `<div data-k="${k}" style="position:absolute;left:${x * bw}px;top:0;width:${w * bw}px;height:${bh}px;background:${bg}"></div>`;
    const lab = (k, amt, s, c) => `<div data-k="${k}" style="grid-area:1/1;text-align:center">${tx(amt, OT * P(1.9, 1.35), c, 800)}${tx(s, OT * P(1.1, 1), c, 800)}</div>`;
    return surf(W, H, `<div style="display:flex;flex-direction:column;height:100%">${head(W, 'Bank account')}
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;padding:0 ${pad}px">
        ${tx(P('All fourteen transfers', 'All 14 transfers'), OT, SEC, 700)}
        <div style="position:relative;width:${bw}px;height:${bh}px;border-radius:${bh * 0.2}px;overflow:hidden;background:#3a4f6a">
          ${sl('g', 0, 0.173, OKG)}${sl('a', 0.173, 0.146, GOLD)}${sl('w', 0.319, 0.681, '#dfe6ee')}</div>
        <div style="display:grid">${lab('t1', '$8.1 million', 'Recovered', GRN)}${lab('t2', '$6.8 million', 'Frozen by a court', GOLD)}${lab('t3', '$31.8 million', 'Still being chased', TXT)}</div></div></div>`);
  }
  const moneyBar = () => card(barHtml, { g: 0, a: 0, w: 0, t1: 0, t2: 0, t3: 0 });

  // ------------------------------------------------------------ the staff setting (one rule not updated when jobs changed)
  const setting = () => card((W, H) => { const port = K.portrait, pad = W * 0.05;
    const chip = (s, bg, c) => `<div style="display:inline-block;background:${bg};border-radius:${OT * 0.3}px;padding:${OT * P(0.12, 0.06)}px ${OT * 0.5}px">${tx(s, OT * P(1.1, 1), c, 800, 'white-space:nowrap')}</div>`;
    const row = (lab, val, hl) => `<div style="position:relative;border-radius:${OT * 0.4}px;background:${FIELD};box-shadow:inset 0 0 0 3px #2a4566;display:flex;flex-direction:column;align-items:flex-start;gap:${OT * P(0.2, 0.05)}px;padding:${OT * P(0.35, 0.2)}px ${OT * 0.5}px">
      ${tx(lab, OT, SEC, 800, 'white-space:nowrap')}${val}${hl ? `<div data-k="hl" style="position:absolute;inset:${-OT * 0.16}px;border-radius:${OT * 0.5}px;border:${OT * 0.14}px solid ${GOLD}"></div>` : ''}</div>`;
    return surf(W, H, `<div style="display:flex;flex-direction:column;height:100%">${head(W, 'Staff settings', gear)}
      <div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;padding:0 ${pad}px">
      ${row('Job', layers([chip('Old job', '#2e4a6c', TXT), chip('New job', BLUE, '#fff')], 'r'))}${row('Payment rights', chip('Not updated', GOLD, INK), true)}</div></div>`); }, { r0: 1, r1: 0, hl: 0 });

  // ------------------------------------------------------------ the two-person approval (idea14), below the two colleagues
  const CTB = P([50, 27], [92, 25]), CTXY = P([50, 63], [50, 49]);
  const control = () => card((W, H) => { const cs = OT * P(1.4, 1.05);
    const st = (s, c, k) => `<div data-k="${k}" style="grid-area:1/1">${tx(s, OT * P(1.2, 1), c, 800)}</div>`;
    const ck = k => `<div style="position:relative;width:${cs}px;height:${cs}px;flex:none"><div style="position:absolute;inset:0;border-radius:50%;border:${OT * 0.1}px solid #50698a;box-sizing:border-box"></div><div data-k="${k}" style="position:absolute;inset:0">${tick(cs, OKG)}</div></div>`;
    return surf(W, H, `<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:${OT * 0.35}px;padding:0 ${W * 0.05}px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:${OT * 0.3}px">${tx('Large transfer', OT, SEC, 800, 'white-space:nowrap')}<div style="display:flex;gap:${OT * 0.4}px">${ck('c1')}${ck('c2')}</div></div>
      <div style="display:grid">${st('Waiting for a second approval', GOLD, 's0')}${st('Approved by two people', GRN, 's1')}</div></div>`); }, { c1: 0, c2: 0, s0: 0, s1: 0 }, CTB, CTXY);

  // ------------------------------------------------------------ a big amount on a dark plate (over the blank sheet in pic01)
  const plate = (amt, sub, c = GOLD, xy = P([50, 63], [50, 58])) => put(`<div style="background:rgba(8,14,26,.84);border-radius:${MAC * 0.3}px;padding:${MAC * 0.2}px ${MAC * 0.5}px;box-shadow:0 14px 40px rgba(0,0,0,.45);text-align:center;white-space:nowrap">${tx(amt, MAC * P(1.15, 1), c, 800)}${sub ? `<div data-k="sb">${tx(sub, OT * P(1.2, 1), TXT, 800)}</div>` : ''}</div>`, xy, { props: { sb: 1 } });
  const plateK = it => { const s = it.node.querySelector('[data-k]'); if (s) it.fn = (t, st) => { s.style.opacity = st.sb; }; return it; };

  // =====================================================================  THE NUMBER  open1-open4  (pic01: two colleagues over a blank sheet)
  const p01a = pic('01', fr(z(1, 0.5, 0.5), z(1, 0.33, 0.5)));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('place1') - 0.5, fr(z(1.12, 0.5, 0.45), z(1, 0.66, 0.5)));
  const amt0 = plateK(plate('$46,700,000', '14 transfers', RED)); set(amt0, 0, { sb: 0 });
  shot(S('open1') - 0.3, [amt0]);
  to(amt0, W_('open2', 'in fourteen'), 0.4, { sb: 1 });
  add(S('open2') + 0.2, cap('Gone from one company'));
  const cNoB = cap('No sign its computers were broken into', GOLD);
  shot(S('open3') - 0.1, [cNoB]);
  shot(S('open4') - 0.1, [cap('The Mailbox That Moved Forty-Six Million', TXT, { pre: 'A true story', size: CAP * 1.05 })]);

  // =====================================================================  A NORMAL JOB  place1-place4  (pic03 the finance office, pic07 at the screen)
  const p03a = scene(S('place1') - 0.5, pic('03', fr(z(1.08, 0.5, 0.42), z(1, 0.37, 0.45))));
  drift(p03a, S('place1'), E('place3') - S('place1'), fr(z(1, 0.5, 0.5), z(1, 0.37, 0.45)));
  if (K.portrait) move(p03a, S('place3') - 0.3, 1.4, { fx: 0.63 });
  shot(S('place1') - 0.2, [cap('Ubiquiti Networks, 2015', GOLD, { pre: 'A technology company' })]);
  const cFin = cap('The finance department'), cBills = cap('They pay the bills and move the money');
  shot(S('place2') - 0.1, [cFin]); swap(W_('place2', 'These people'), cFin, cBills);
  const cHK = cap('It owns a smaller company in Hong Kong'), cSub = cap('A subsidiary', GOLD);
  shot(S('place3') - 0.1, [cHK]); swap(W_('place3', 'That is called'), cHK, cSub);
  const p07a = scene(S('place4') - 0.4, pic('07', fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1))));
  drift(p07a, S('place4'), dur('place4') + 0.4, fr(z(1.05, 0.5, 0.5), z(1.3, 0.38, 1)));
  const pa0 = pay({ to: 'Parent company' }), pt0 = pointer(pa0);
  shot(S('place4') - 0.1, [pa0, pt0, cap('Normal office work')]);
  moveTo(pt0, pa0, S('place4') + 0.5, 1.0); click(pt0, pa0, S('place4') + 1.7);

  // =====================================================================  THE MESSAGES  mail1-mail6  (pic05: the clerk as the email arrives)
  // phone: pic05 is a face close-up with no room for the email, so the phone uses pic17 (she reads the request on her screen)
  const p05a = scene(S('mail1') - 0.5, pic(P('05', '17'), fr(z(1.3, 1, 0.45), z(1.3, 0.38, 1))));
  drift(p05a, S('mail1'), E('mail6') - S('mail1'), fr(z(1.4, 1, 0.42), z(1.36, 0.38, 1)));
  const NAMES = ['Senior officer', 'Chief executive', 'London lawyer'];
  const em1 = mail(NAMES, '19 May 2015', STORY, { n0: 0, dt: 0 });
  const cOne = cap('An email for one worker in finance');
  shot(S('mail1') - 0.2, [em1]);
  to(em1, S('mail1') + 0.6, 0.35, { dt: 1 }); add(W_('mail1', 'for one worker'), cOne);
  to(em1, W_('mail2', 'senior officer'), 0.35, { n0: 1 });
  const cDeal = cap('“We are buying a company”');
  swap(W_('mail2', 'It says'), cOne, cDeal);
  drop(S('mail3') - 0.2, cDeal);
  mShow(em1, S('mail3'), 3, 1); mShow(em1, W_('mail3', 'We are'), 3, 2); mShow(em1, W_('mail3', 'Please'), 3, 3);
  const cRec = cap('Words rebuilt for this film', GOLD), cFalse = cap('The messages were false', RED);
  add(S('mail4') + 0.1, cRec);
  swap(S('mail5') - 0.1, cRec, cFalse); to(em1, S('mail5') + 0.1, 0.6, { pe: 1 }, 'out');
  const cMore = cap('More false senders', RED);
  swap(S('mail6'), cFalse, cMore); to(em1, S('mail6') - 0.1, 0.4, { pe: 0 });
  to(em1, W_('mail6', 'chief executive'), 0.3, { n0: 0, n1: 1 }); to(em1, W_('mail6', 'a lawyer'), 0.3, { n1: 0, n2: 1 });

  // =====================================================================  YOUR TURN  (pic06: hand on chin; the pointer stops short of the button)
  const p06a = scene(S('turn') - 0.5, pic('06', fr(z(1.15, 1, 0.5), z(1.25, 0.43, 1))));
  drift(p06a, S('turn'), S('act1') - S('turn'), fr(z(1.22, 1, 0.46), z(1.32, 0.43, 1)));
  const pt = pay({}, { cn: 0 }), ptr = pointer(pt);
  shot(S('turn') - 0.2, [pt, ptr, cap('What would you do?', TXT, { pre: 'Your turn' })]);
  moveTo(ptr, pt, S('turn') + 1.2, 2.2, 1.35);

  // =====================================================================  THE TRANSFERS  act1-act5  (pic07 at the keyboard)
  const p07b = scene(S('act1') - 0.4, pic('07', fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1))));
  drift(p07b, S('act1'), E('act4') - S('act1'), fr(z(1.08, 0.6, 0.5), z(1.3, 0.38, 1)));
  const cSent = cap('The money was sent', RED);
  shot(S('act1') - 0.3, [pt, ptr, cSent], { scale: 0 });
  moveTo(ptr, pt, S('act1') + 0.1, 0.4); click(ptr, pt, S('act1') + 0.6); to(pt, S('act1') + 0.8, 0.3, { cn: 1 });
  const cDates = cap('20 May – 5 June 2015', GOLD);
  swap(S('act2'), cSent, cDates);
  const beats = [0.06, 0.3, 0.48, 0.62, 0.73].map(k => F('act2', k));
  beats.forEach(b => { set(pt, b - 0.18, { sent: 0, btn: 1 }); click(ptr, pt, b); });
  to(pt, beats[0], beats[4] - beats[0] + 0.1, { n: 14 }, 'in');
  const bf1 = benef('Receiving company');
  const cSev = cap('Firms in several countries'), cNoPrev = cap(P('Never done business with them', 'No past business with them'), GOLD);
  shot(S('act3') - 0.1, [bf1, cSev]); swap(W_('act3', 'The company had'), cSev, cNoPrev);
  const bk = card((W, H) => surf(W, H, `<div style="display:flex;flex-direction:column;height:100%">${head(W, 'Bank account')}<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${OT * 0.3}px;text-align:center">
    ${tx('Sent in 14 transfers', OT, SEC, 700)}${tx('$46,700,000', Math.min(MAC * P(0.95, 0.95), W * 0.86 / 6.6), RED, 800, 'white-space:nowrap')}</div></div>`));
  shot(S('act4') - 0.1, [bk]);
  // the deal: back to her doubt (pic06), the message again
  const p06b = scene(S('act5') - 0.4, pic('06', fr(z(1.15, 1, 0.5), z(1.25, 0.43, 1))));
  drift(p06b, S('act5'), dur('act5') + 0.4, fr(z(1.2, 1, 0.48), z(1.3, 0.43, 1)));
  const em2 = mail(NAMES, '19 May 2015', STORY, m3());
  const cDeal2 = cap('And the deal?'), cNoDeal = cap('The deal was invented', RED);
  shot(S('act5') - 0.1, [em2, cDeal2]); swap(W_('act5', 'The deal was'), cDeal2, cNoDeal);

  // =====================================================================  THE TRUTH  rev1-rev3  (pic10: the chief executive gets the call)
  const p10a = scene(S('rev1') - 0.5, pic('10', fr(z(1, 0.5, 0.5), z(1.1, 0.4, 0.4))));
  drift(p10a, S('rev1'), dur('rev1'), fr(z(1.1, 0.42, 0.4), z(1.2, 0.4, 0.4)));
  const cFBI = cap('The FBI warns the chief executive', GOLD, { pre: '5 June 2015' }), cTaken = cap('“Money may have been taken”', RED);
  shot(S('rev1') - 0.2, [cFBI]); swap(W_('rev1', 'Money may'), cFBI, cTaken);
  move(p10a, S('rev2') - 0.4, 1.2, fr(z(1.22, 1, 0.45), z(1.15, 0.4, 1)));
  const em3 = mail(NAMES, '', STORY, m3({ n0: 0, n1: 1 }));
  const cImp = cap('Employee impersonation', RED);
  shot(S('rev2') - 0.1, [em3]);
  to(em3, S('rev2') + 0.9, 0.6, { pe: 1 }, 'out');
  const tL = W_('rev2', 'and a lawyer');
  to(em3, tL - 0.3, 0.3, { pe: 0 }); to(em3, tL, 0.3, { n1: 0, n2: 1 }); to(em3, tL + 0.6, 0.6, { pe: 1 }, 'out');
  add(W_('rev2', 'The company called'), cImp);
  drift(p10a, S('rev2') + 0.8, E('rev3') - S('rev2'), fr(z(1.3, 1, 0.42), z(1.22, 0.4, 1)));
  const bf2 = benef("Strangers' accounts");
  shot(S('rev3') - 0.1, [bf2, cap('The money was gone', RED)]);

  // =====================================================================  HOW IT ENDED  end1-end8  (pic11 the recovery calls, pic01 the loss)
  const p11a = scene(S('end1') - 0.5, pic('11', fr(z(1, 0.5, 0.5), z(1.1, 0.45, 0.4))));
  drift(p11a, S('end1'), E('end2') - S('end1'), fr(z(1.12, 0.45, 0.42), z(1.18, 0.45, 0.4)));
  const cBank = cap('The company calls the bank', GRN), cCourt = cap('Court cases abroad', GOLD);
  shot(S('end1') - 0.2, [cBank]); swap(W_('end1', 'It also'), cBank, cCourt);
  shot(S('end2') - 0.1, [cap(P('Police in America and other countries work together', 'Police in the US and abroad work together'))]);
  move(p11a, S('end3') - 0.5, 1.2, fr(z(1.3, 1, 0.45), z(1.15, 0.45, 1)));
  drift(p11a, S('end3') + 0.8, E('end4') - S('end3'), fr(z(1.36, 1, 0.42), z(1.22, 0.45, 1)));
  const mb = moneyBar();
  const cAug = cap('By 6 August 2015', GOLD);
  shot(S('end3') - 0.1, [mb, cAug]);
  to(mb, W_('end3', 'eight point one'), 0.4, { g: 1, t1: 1 });
  drop(S('end4') - 0.2, cAug);
  to(mb, S('end4'), 0.35, { t1: 0 }); to(mb, S('end4') + 0.2, 0.4, { a: 1, t2: 1 });
  const t31 = W_('end4', 'Thirty-one');
  to(mb, t31, 0.3, { t2: 0 }); to(mb, t31 + 0.15, 0.4, { w: 1, t3: 1 });
  // end6: the experts' finding, on the two colleagues
  const p01b = scene(S('end6') - 0.4, pic('01', fr(z(1.06, 0.5, 0.42), z(1.1, 0.66, 0.4))));
  drift(p01b, S('end6'), dur('end6'), fr(z(1.14, 0.5, 0.4), z(1.1, 0.33, 0.4)));
  const cNo1 = cap('Experts: no break-in to its computers', GOLD), cNo2 = cap('And no worker helped the thieves', GOLD);
  shot(S('end6') - 0.1, [cNo1]); swap(W_('end6', 'and no sign'), cNo1, cNo2);
  // end7: the payment rules (the manager over his papers)
  const p11b = scene(S('end7') - 0.4, pic('11', fr(z(1.3, 1, 0.45), z(1.15, 0.45, 1))));
  drift(p11b, S('end7'), dur('end7'), fr(z(1.36, 1, 0.42), z(1.22, 0.45, 1)));
  const stg = setting();
  const cRules = cap('Payment rules not good enough'), cNotUp = cap('One rule not updated when jobs changed', GOLD);
  shot(S('end7') - 0.1, [stg, cRules]);
  const tJobs = W_('end7', 'One rule');
  swap(tJobs, cRules, cNotUp); to(stg, tJobs + 0.6, 0.4, { r0: 0, r1: 1 }); to(stg, W_('end7', 'when people') + 0.3, 0.4, { hl: 1 });
  // end8: the loss, on the blank sheet again
  const p01c = scene(S('end8') - 0.4, pic('01', fr(z(1.1, 0.5, 0.5), z(1, 0.33, 0.5))));
  drift(p01c, S('end8'), E('trick1') - S('end8'), fr(z(1.18, 0.5, 0.48), z(1, 0.66, 0.5)));
  const loss = plate('$39.1 million', 'Counted as a loss', RED);
  shot(S('end8') - 0.1, [loss, cap('In its accounts')]);
  shot(S('trick1') - 0.1, [cap('So what was the trick?', GOLD)]);

  // =====================================================================  THE TRICK  trick2-trick4  (pic17: a request that looks right)
  const p17a = scene(S('trick2') - 0.4, pic('17', fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1))));
  drift(p17a, S('trick2'), E('trick4') - S('trick2'), fr(z(1.08, 0.55, 0.5), z(1.3, 0.38, 1)));
  shot(S('trick2') - 0.1, [cap(P('They pretended to be people she trusted', 'Posing as people she trusted'))]);
  const cReal = cap('Real company', GRN), cMoney = cap('Real money', GRN), cFS = cap('Only the sender was a lie', RED);
  const tMoney = W_('trick4', 'The money'), tOnly = W_('trick4', 'Only the');
  const em5 = mail(NAMES, '', STORY, m3({ n0: 0, n1: 1 }));
  shot(S('trick4') - 0.1, [cReal]); swap(tMoney, cReal, cMoney);
  shot(tOnly, [em5, cFS]); to(em5, tOnly + 0.7, 0.6, { pe: 1 }, 'out');

  // =====================================================================  ONE CHECK  back1-back7 (imagined)  pic05 -> pic06 -> pic14 -> pic15 -> pic07
  const p05b = scene(S('back1') - 0.5, pic(P('05', '17'), fr(z(1.3, 1, 0.45), z(1.3, 0.38, 1))));
  drift(p05b, S('back1'), E('back2') - S('back1'), fr(z(1.36, 1, 0.43), z(1.36, 0.38, 1)));
  const em6 = mail(NAMES, '19 May 2015', STORY, { m0: 1 });
  const cBack = cap('Back to 19 May', GOLD, { pre: 'Imagine' }), cSameReq = cap('The same request');
  shot(S('back1') - 0.1, [em6, cBack]);
  swap(S('back2'), cBack, cSameReq); mShow(em6, W_('back2', 'asks finance'), 3, 3);
  const p06c = scene(S('back3') - 0.4, pic('06', fr(z(1.15, 1, 0.5), z(1.25, 0.43, 1))));
  drift(p06c, S('back3'), dur('back3'), fr(z(1.22, 1, 0.46), z(1.3, 0.43, 1)));
  const pa4 = pay(), pt4 = pointer(pa4, 0.25);
  const cStops = cap('Someone stops', GRN);
  shot(S('back3') - 0.1, [pa4, pt4]); add(W_('back3', 'someone stops'), cStops);
  to(pt4, W_('back3', 'someone stops') + 0.3, 1.0, { du: P(2.4, 2), dv: -P(1, 1.6), o: 0.85 }, 'out');
  const p14a = scene(S('back4') - 0.4, pic('14', fr(z(1, 0.5, 0.5), z(1.1, 0.42, 0.5))));
  drift(p14a, S('back4'), E('back5') - S('back4'), fr(z(1.12, 0.42, 0.42), z(1.2, 0.42, 0.45)));
  const cNoRep = cap('She does not answer the email'), cKnown = cap('She calls the number she already has', GRN);
  shot(S('back4') - 0.1, [cNoRep]); swap(W_('back4', 'or calls'), cNoRep, cKnown);
  shot(S('back5') - 0.1, [cap('“Did you really ask me to send this money?”')]);
  const p15 = scene(S('back6') - 0.4, pic('15', fr(z(1, 0.5, 0.5), z(1.1, 0.4, 0.45))));
  drift(p15, S('back6'), dur('back6') + 0.4, fr(z(1.1, 0.4, 0.4), z(1.18, 0.4, 0.4)));
  shot(S('back6') - 0.1, [cap('“No. I did not send that message.”', GRN)]);
  const p07c = scene(S('back7') - 0.4, pic('07', fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1))));
  drift(p07c, S('back7'), dur('back7') + 0.4, fr(z(1.06, 0.55, 0.5), z(1.3, 0.38, 1)));
  const pa5 = pay();
  const cCheck = cap('One short check', GRN);
  shot(S('back7') - 0.1, [pa5, cCheck]); to(pa5, W_('back7', 'And the counter'), 0.4, { btn: 0, zr: 1 });

  // =====================================================================  THE IDEA BEHIND IT  idea1-idea14
  const p17b = scene(S('idea1') - 0.6, pic('17', fr(z(1, 0.5, 0.5), z(1, 0.42, 0.5))));
  drift(p17b, S('idea1') - 0.6, E('idea2') - S('idea1') + 0.6, fr(z(1.1, 0.42, 0.45), z(1.12, 0.38, 0.45)));
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD)]);
  shot(S('idea2') - 0.1, [cap('Business email compromise', GOLD, { pre: 'The FBI calls it', size: CAP * P(1.15, 1) })]);
  move(p17b, S('idea3') - 0.4, 1.2, fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1)));
  const em7 = mail(['Senior officer', 'Your colleague'], '', STORY, m3());
  const cFalseId = cap(P('The thief pretends to be someone inside', 'Posing as someone inside'), RED);
  shot(S('idea3') - 0.1, [em7, cFalseId]); to(em7, S('idea3') + 0.4, 0.35, { n0: 0, n1: 1 });
  const bf3 = benef('Account the thief controls');
  shot(S('idea4') - 0.1, [bf3, cap('One goal: move the money', RED)]);
  // the FBI figures, over the two worried colleagues
  const p01d = scene(S('idea5') - 0.4, pic('01', fr(z(1, 0.5, 0.5), z(1, 0.33, 0.5))));
  drift(p01d, S('idea5'), E('idea6') - S('idea5'), fr(z(1.1, 0.5, 0.46), z(1, 0.66, 0.5)));
  shot(S('idea5') - 0.1, [cap(P('2nd most costly crime reported to the FBI', '2nd most costly crime'), GOLD, { pre: P('2024', 'Reported to the FBI, 2024') })]);
  shot(S('idea6') - 0.1, [plate('$2.77 billion', 'In one year', RED), cap('FBI, 2024')]);
  // idea7-idea12: ONE false message held still while it gives itself away
  const p17c = scene(S('idea7') - 0.5, pic('17', fr(z(1, 0.5, 0.5), z(1.25, 0.38, 1))));
  drift(p17c, S('idea7'), E('idea12') - S('idea7'), fr(z(1.1, 0.6, 0.5), z(1.35, 0.38, 1)));
  const HL = s => `<span style="background:${GOLD};border-radius:6px;padding:0 4px;-webkit-box-decoration-break:clone;box-decoration-break:clone">${s}</span>`;
  const mTxt = (a, b, c) => `Please ${a ? HL('send the money') : 'send the money'} ${b ? HL('today') : 'today'}. ${c ? HL('Keep this between us.') : 'Keep this between us.'}`;
  const em8 = mail(['Your colleague'], 'Today', [mTxt(0, 0, 0), mTxt(1, 0, 0), mTxt(1, 1, 0), mTxt(1, 1, 1)], { m0: 0, m1: 1 });
  const cHow = cap('It works in three steps', GOLD), cLooks = cap('1. It looks like a colleague wrote it'), cAsks = cap('2. It asks finance to send money'),
    cLeaves = cap('3. Nobody checks: the money leaves', RED), cHard = cap('Hard to get back', RED);
  shot(S('idea7') - 0.1, [cHow]);
  shot(S('idea8') - 0.1, [em8, cLooks]);
  swap(S('idea9') - 0.1, cLooks, cAsks); mShow(em8, W_('idea9', 'send money'), 4, 2);
  swap(S('idea10') - 0.1, cAsks, cLeaves); swap(W_('idea10', 'and it is hard'), cLeaves, cHard);
  const cSigns = cap('Warning signs', GOLD), cReq = cap('A request to move money', GOLD), cHurry = cap('A push to hurry', GOLD), cSecret = cap('A demand to keep it secret', GOLD);
  const tS1 = S('idea11') + 1.6, tS2 = S('idea11') + 3.55, tS3 = S('idea11') + 5.1;   // measured from the voice
  mShow(em8, S('idea11') - 0.2, 4, 1);
  swap(S('idea11') - 0.1, cHard, cSigns); swap(tS1, cSigns, cReq); mShow(em8, tS1 + 0.1, 4, 2);
  swap(tS2, cReq, cHurry); mShow(em8, tS2 + 0.1, 4, 3); swap(tS3, cHurry, cSecret); mShow(em8, tS3 + 0.1, 4, 4);
  const cLook = cap('It can look real and still be false', RED);
  swap(S('idea12') - 0.1, cSecret, cLook); to(em8, S('idea12') + 0.8, 0.7, { pe: 1 }, 'out');
  // idea13: the defence, the clerk on the phone
  const p14b = scene(S('idea13') - 0.4, pic('14', fr(z(1.1, 0.42, 0.45), z(1.15, 0.42, 0.45))));
  drift(p14b, S('idea13'), dur('idea13'), fr(z(1.2, 0.42, 0.4), z(1.22, 0.42, 0.42)));
  const cVoice = cap('Check by voice or in person', GRN), cHave = cap('Use a number you already have', GRN), cNever = cap('Never the one in the message', GOLD);
  const tHave = W_('idea13', 'with a number'), tNever = W_('idea13', 'never the one');
  shot(S('idea13') - 0.1, [cVoice]); swap(tHave, cVoice, cHave); swap(tNever, cHave, cNever);
  // idea14: two colleagues, two approvals (pic03)
  const p03b = scene(S('idea14') - 0.4, pic('03', fr(z(1.1, 0.5, 0.3), z(1.25, 0.37, 1))));
  drift(p03b, S('idea14'), dur('idea14') + 0.4, fr(z(1.16, 0.5, 0.28), z(1.25, 0.37, 1)));
  const t2nd = W_('idea14', 'ask a second');
  if (K.portrait) move(p03b, t2nd, 1.2, { fx: 0.63 });
  const ctl = control();
  shot(S('idea14') - 0.1, [ctl]);
  to(ctl, S('idea14') + 0.9, 0.35, { c1: 1, s0: 1 });
  add(t2nd, cap('A second person approves', GRN)); to(ctl, t2nd + 1.4, 0.4, { c2: 1, s0: 0, s1: 1 });

  // =====================================================================  REMEMBER  close1-close3  (pic14: she checks, the camera pulls back)
  const p14c = scene(S('close1') - 0.5, pic('14', fr(z(1.25, 0.42, 0.4), z(1.2, 0.42, 0.42))));
  drift(p14c, S('close1'), K.lesson.T - S('close1'), fr(z(1, 0.5, 0.5), z(1.05, 0.45, 0.5)));
  const cRem = cap('So remember this story'), cWhen = cap('A message asks for money?', GOLD), cStop = cap('Stop.', GOLD), cOther = cap('Check another way.', GRN);
  shot(S('close1') - 0.1, [cRem]);
  swap(S('close2') - 0.1, cRem, cWhen);
  const tStop = S('close2') + 2.1, tOther = S('close2') + 3.0;            // measured from the voice
  swap(tStop, cWhen, cStop); swap(tOther, cStop, cOther);
  const cGone = cap('Money already gone?', RED), cTell = cap('Tell your manager and your bank at once', GRN),
    cAll = cap('Stop. Check another way.<br>Tell someone.', GOLD, { size: CAP * 1.1 });
  swap(S('close3') - 0.1, cOther, cGone); swap(S('close3') + 1.85, cGone, cTell); swap(S('close3') + 4.15, cTell, cAll);
}
