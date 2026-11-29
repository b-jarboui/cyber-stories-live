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

  // ------------------------------------------------------------ motion layer (motion-final.md: SM01-SM07 + small life details). Added on top: flat shapes, no people.
  const SW = VW * U, SH = VH * U;                                                        // stage px
  const cl = x => Math.max(0, Math.min(1, x)), lerp = (a, b, k) => a + (b - a) * k;
  const eOut = a => 1 - Math.pow(1 - cl(a), 3), eIO = a => { a = cl(a); return a < 0.5 ? 4 * a * a * a : 1 - Math.pow(-2 * a + 2, 3) / 2; };
  const eExpo = a => (a >= 1 ? 1 : 1 - Math.pow(2, -10 * cl(a))), eSin = a => 0.5 - 0.5 * Math.cos(Math.PI * cl(a));
  const eBack = a => { a = cl(a); const c = 1.9; return 1 + (c + 1) * Math.pow(a - 1, 3) + c * Math.pow(a - 1, 2); };
  const hsh = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const ENV = `${K.art}newcastle-2017/layer06t.png`, ENVR = 283 / 400;                  // the envelope (white keyed out)
  const envImg = (w, cls = '', st = '') => `<img class="${cls}" src="${ENV}" decoding="sync" style="position:absolute;left:0;top:0;width:${w}px;height:${w * ENVR}px;max-width:none;${st}">`;
  const also = (it, f) => { const f0 = it.fn; it.fn = (t, s, n) => { if (f0) f0(t, s, n); f(t, s, n); }; return it; };
  const rel = n => { const s = n.closest('.sv-stage').getBoundingClientRect(), r = n.getBoundingClientRect(); return { x: ((r.left + r.right) / 2 - s.left) / s.width * SW, y: ((r.top + r.bottom) / 2 - s.top) / s.height * SH, w: r.width / s.width * SW, h: r.height / s.height * SH }; };
  const place = (e, x, y, w, h, extra = '') => { e.style.transform = `translate(${x - w / 2}px,${y - h / 2}px) ${extra}`; };
  // a transparent full-frame layer, shown from t0 to t1
  function layer(html, t0, t1, z) { const it = el(`<div style="position:relative;width:${SW}px;height:${SH}px;overflow:hidden;pointer-events:none">${html}</div>`, { u: 0, v: 0, z }); set(it, t0, { o: 1 }); set(it, t1, { o: 0 }); return it; }
  // flat icons
  const lens = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><circle cx="10" cy="10" r="7" fill="#fff8e6" stroke="#b5832e" stroke-width="2.6"/><path d="M15.2 15.2 L22 22" stroke="#b5832e" stroke-width="3.6" stroke-linecap="round"/></svg>`;
  const idCard = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2.5" fill="#fff8e6" stroke="${NAVY}" stroke-width="1.8"/><rect x="4.8" y="8" width="5.5" height="6.5" rx="1" fill="#c9a76a"/><path d="M12.5 9 H19 M12.5 12 H19 M12.5 15 H17" stroke="${NAVY}" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  const houseIco = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M3 11.5 L12 3.5 L21 11.5 V21 H3 Z" fill="#fff8e6" stroke="${NAVY}" stroke-width="1.8" stroke-linejoin="round"/><rect x="9.6" y="14" width="4.8" height="7" fill="#c9a76a"/></svg>`;
  const calIco = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2.5" fill="#fff8e6" stroke="${NAVY}" stroke-width="1.8"/><rect x="3" y="5" width="18" height="4.5" fill="${RED}"/><path d="M8 3 V7 M16 3 V7" stroke="${NAVY}" stroke-width="2" stroke-linecap="round"/>${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${5.6 + c * 3.4}" y="${11.4 + r * 3}" width="2.2" height="1.8" fill="#9fb0c4"/>`).join('')).join('')}</svg>`;
  const monIco = s => `<svg width="${s}" height="${s * 0.84}" viewBox="0 0 50 42"><rect x="1" y="1" width="48" height="32" rx="4" fill="#dfe7f1" stroke="${NAVY}" stroke-width="2.4"/><rect x="22" y="33" width="6" height="5" fill="${NAVY}"/><rect x="12" y="38" width="26" height="3.5" rx="1.5" fill="${NAVY}"/></svg>`;
  const homeSvg = s => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M2.5 11.5 L12 3 L21.5 11.5 V21.5 H2.5 Z" fill="currentColor" stroke="rgba(8,14,26,.55)" stroke-width="1.2" stroke-linejoin="round"/><rect x="9.5" y="14.5" width="5" height="7" fill="rgba(8,14,26,.55)"/></svg>`;
  const CUR = s => `<svg width="${s * 0.72}" height="${s}" viewBox="0 0 18 25"><path d="M1.5 1.5 L1.5 20 L6.2 15.6 L9.6 23.2 L13 21.7 L9.7 14.3 L16 14.1 Z" fill="#fff" stroke="#1d2a40" stroke-width="1.8" stroke-linejoin="round"/></svg>`;
  // an outline drawn around a card, edge after edge (prop p 0..1)
  const trace = (cls, inset, c, th) => `<div class="${cls}" style="position:absolute;inset:${inset}px;pointer-events:none">${['top:0;left:0;height:TH;width:100%;transform-origin:0 50%', 'top:0;right:0;width:TH;height:100%;transform-origin:50% 0', 'bottom:0;right:0;height:TH;width:100%;transform-origin:100% 50%', 'bottom:0;left:0;width:TH;height:100%;transform-origin:50% 100%'].map(s => `<i style="position:absolute;display:block;background:${c};border-radius:${th}px;${s.replace(/TH/g, th + 'px')};transform:scale(0)"></i>`).join('')}</div>`;
  const traceSet = (box, p, c) => { [...box.children].forEach((x, k) => { const a = cl(p * 4 - k); x.style.transform = (k % 2 ? 'scaleY(' : 'scaleX(') + a + ')'; if (c) x.style.background = c; }); };
  const dotGrid = (n, cols, s, g, c, cls = 'dg', wave = false) => `<div class="${cls}" style="position:relative;display:grid;grid-template-columns:repeat(${cols},${s}px);gap:${g}px;justify-content:center;padding:${g}px;overflow:hidden">${[...Array(n)].map(() => `<i style="display:block;width:${s}px;height:${s}px;border-radius:50%;background:${c}"></i>`).join('')}${wave ? `<div class="wv" style="position:absolute;top:-10%;bottom:-10%;left:0;width:45%;border-radius:50%;background:radial-gradient(closest-side, rgba(126,224,201,.75), rgba(126,224,201,.35) 60%, rgba(126,224,201,0));opacity:0"></div>` : ''}</div>`;

  // the mouse on a mail window. keys: [[t, d, target, ease]] (first one: start place); target = 'in' | 'btn' | 'near' | 'att'; clicks: [t]
  function mouse(mailIt, t0, t1, keys, clicks = []) {
    const cs = P(48, 62);
    const L = layer(`<div class="rp" style="position:absolute;left:0;top:0;width:${cs * 2}px;height:${cs * 2}px;border-radius:50%;border:${Math.round(cs * 0.12)}px solid ${GOLD};opacity:0"></div><div class="cu" style="position:absolute;left:0;top:0;transform-origin:0 0;filter:drop-shadow(0 3px 5px rgba(0,0,0,.45))">${CUR(cs)}</div>`, t0, t1, 950);
    const cu = L.node.querySelector('.cu'), rp = L.node.querySelector('.rp');
    const btn = mailIt.node.querySelector('.btn'), att = mailIt.node.querySelector('.att');
    const pt = k => {
      if (k === 'btn' || k === 'near') { const b = rel(btn); return k === 'btn' ? { x: b.x - b.w * 0.05, y: b.y } : { x: b.x - b.w * 0.95, y: b.y + b.h * 0.25 }; }
      if (k === 'att') { const a = rel(att); return { x: a.x + a.w * 0.12, y: a.y + a.h * 0.1 }; }
      const m = rel(mailIt.node); return { x: m.x - m.w * 0.18, y: m.y + m.h * 0.36 };
    };
    L.fn = t => {
      let p = pt(keys[0][2]);
      for (let i = 1; i < keys.length; i++) { const [ts, d, k, e] = keys[i]; if (t <= ts) break; const q = pt(k), a = (e || eIO)(cl((t - ts) / d)); p = { x: lerp(p.x, q.x, a), y: lerp(p.y, q.y, a) }; }
      let sc = 1, ro = 0, ra = 0;
      for (const c of clicks) { const a = (t - c) / 0.5; if (a >= 0 && a < 1) { ra = a; ro = 0.9 * (1 - a); } if (t >= c && t < c + 0.14) sc = 0.84; }
      cu.style.transform = `translate(${p.x}px,${p.y}px) scale(${sc})`;
      rp.style.opacity = ro; place(rp, p.x, p.y, cs * 2, cs * 2, `scale(${0.3 + 1.3 * eOut(ra)})`);
    };
    return L;
  }

  // SM02 / SM07 step 1: the file lifts from the attachment and slides into an envelope, which shrinks back to the attachment
  function stuff(mailIt, t0, k = 1) {
    const D = P(0.12, 0.08) * SH, ew = D * 1.9;
    const L = layer(`<div class="dc" style="position:absolute;left:0;top:0;filter:drop-shadow(0 6px 12px rgba(0,0,0,.35))">${fileIco(D)}</div>${envImg(ew, 'ev', 'filter:drop-shadow(0 8px 16px rgba(0,0,0,.4))')}`, t0, t0 + 2.1 / k, 940);
    const dc = L.node.querySelector('.dc'), ev = L.node.querySelector('.ev'), att = mailIt.node.querySelector('.att');
    L.fn = t => {
      const a = (t - t0) * k, A = rel(att), x = A.x, Ey = A.y - P(0.04, 0) * SH, eh = ew * ENVR;
      // the document: rises above the attachment, then slides down behind the envelope
      const up = eOut(a / 0.4), down = eSin((a - 0.75) / 0.6);
      const dy = lerp(A.y, Ey - D * 1.25, up) + (Ey + D * 0.1 - (Ey - D * 1.25)) * down;
      dc.style.opacity = cl(a / 0.15) * (1 - cl((a - 1.25) / 0.1)); place(dc, x, dy, D * 0.8, D, `scale(${lerp(0.5, 1, up)})`);
      // the envelope: grows out of the attachment, closes (a small squash), shrinks back into it
      const g = eBack((a - 0.3) / 0.35), sq = a > 1.3 && a < 1.5 ? 1 - 0.1 * Math.sin(Math.PI * (a - 1.3) / 0.2) : 1, back = Math.pow(cl((a - 1.6) / 0.4), 2);
      const s = g * (1 - back * 0.8), ey = lerp(Ey, A.y, back);
      ev.style.opacity = cl((a - 0.3) / 0.1) * (1 - cl((a - 1.85) / 0.15)); place(ev, x, ey, ew, eh, `scale(${s},${s * sq})`);
    };
    return L;
  }

  // SM03: one click, 77 envelopes fly out to 77 homes on a simple dark map; the card's number counts them in
  function burst(mailIt, T0, D, Tout, excl, late, field) {
    const hs = P(46, 54), ew = P(58, 66), n = 77;
    // homes: a jittered honeycomb filling the free parts of the frame (never under a card)
    const inR = (x, y, r, m) => x > r[0] * SW - m && x < r[2] * SW + m && y > r[1] * SH - m && y < r[3] * SH + m;
    let pts = [];
    for (let d = 160; d > 40; d *= 0.97) {
      pts = [];
      for (let r = 0, y = field[1] * SH; y < field[3] * SH; r++, y += d * 0.87)
        for (let x = field[0] * SW + (r % 2 ? d / 2 : 0); x < field[2] * SW; x += d) {
          const j = pts.length + r * 31, px = x + (hsh(j) - 0.5) * d * 0.32, py = y + (hsh(j + 7) - 0.5) * d * 0.3;
          if (!excl.some(e => inR(px, py, e, hs * 0.75))) pts.push({ x: px, y: py, late: late.some(e => inR(px, py, e, hs * 0.6)) });
        }
      if (pts.length >= n) break;
    }
    pts = [...Array(n)].map((_, i) => pts[Math.floor(i * pts.length / n)]);
    pts.forEach((p, i) => { p.r = hsh(i + 400); });
    pts.sort((a, b) => (a.late - b.late) || (a.r - b.r));                   // all directions at once; the homes under the mail window land last
    // launches start slowly and turn into a flood
    pts.forEach((p, i) => { p.t = T0 + D * Math.pow(i / (n - 1), 0.5); p.side = hsh(i + 90) > 0.5 ? 1 : -1; });
    const streets = [...Array(9)].map((_, i) => { const hz = i < 4, k = (i % 4 + 0.6 + hsh(i) * 0.6) / 4.2; return hz ? `<path d="M0 ${k * SH} Q${SW / 2} ${k * SH + (hsh(i + 3) - 0.5) * SH * 0.2} ${SW} ${k * SH + (hsh(i + 5) - 0.5) * SH * 0.1}"/>` : `<path d="M${k * SW} 0 Q${k * SW + (hsh(i + 3) - 0.5) * SW * 0.12} ${SH / 2} ${k * SW + (hsh(i + 8) - 0.5) * SW * 0.1} ${SH}"/>`; }).join('');
    const html = `<div class="root" style="position:absolute;inset:0;opacity:0"><div style="position:absolute;inset:0;background:rgba(9,16,31,.95)"></div>
      <svg width="${SW}" height="${SH}" style="position:absolute;left:0;top:0" fill="none" stroke="rgba(150,180,220,.13)" stroke-width="${P(14, 16)}" stroke-linecap="round">${streets}</svg>
      <div class="src" style="position:absolute;left:0;top:0;width:${hs * 2.6}px;height:${hs * 2.6}px;border-radius:50%;background:radial-gradient(closest-side, rgba(242,196,107,.9), rgba(242,196,107,0))"></div>
      ${pts.map(() => `<div class="hm" style="position:absolute;left:0;top:0;width:${hs}px;height:${hs}px;color:#5d7391">${homeSvg(hs)}</div><div class="rg" style="position:absolute;left:0;top:0;width:${hs * 1.9}px;height:${hs * 1.9}px;border-radius:50%;border:${Math.round(hs * 0.08)}px solid ${GOLD};opacity:0"></div>`).join('')}
      ${pts.map(() => envImg(ew, 'fe', 'opacity:0;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45))')).join('')}</div>`;
    const L = layer(html, T0 - 0.05, Tout + 0.4, 190);
    const root = L.node.querySelector('.root'), src = L.node.querySelector('.src'), hm = [...L.node.querySelectorAll('.hm')], rg = [...L.node.querySelectorAll('.rg')], fe = [...L.node.querySelectorAll('.fe')];
    const btn = mailIt.node.querySelector('.btn');
    let O = null;
    const O0 = P({ x: 0.885 * SW, y: 0.573 * SH }, { x: 0.705 * SW, y: 0.634 * SH });   // where Send sits (only for the flight times, so seeking is exact)
    pts.forEach(p => { p.d = Math.min(1.15, Math.max(0.55, 0.45 + Math.hypot(p.x - O0.x, p.y - O0.y) / (1.15 * SW))); });
    L.fn = t => {
      const B = rel(btn); O = { x: B.x, y: B.y };
      root.style.opacity = eOut((t - T0) / 0.45) * (1 - cl((t - Tout) / 0.35));
      const busy = t < pts[n - 1].t + 0.3;
      src.style.opacity = busy ? 0.55 + 0.35 * Math.sin(t * 18) : Math.max(0, 0.9 - (t - pts[n - 1].t - 0.3) * 2);
      place(src, O.x, O.y, hs * 2.6, hs * 2.6);
      pts.forEach((p, i) => {
        const dx = p.x - O.x, dy = p.y - O.y, dist = Math.hypot(dx, dy), d = p.d, arr = p.t + d;
        // the flight: an arc (bends to one side and upwards), slow-fast-slow
        const a = (t - p.t) / d, e = fe[i];
        if (a <= 0 || a >= 1) e.style.opacity = 0;
        else {
          const k = eIO(a), cx = (O.x + p.x) / 2 - dy / (dist || 1) * dist * 0.3 * p.side, cy = (O.y + p.y) / 2 + dx / (dist || 1) * dist * 0.3 * p.side - dist * 0.18;
          const x = (1 - k) * (1 - k) * O.x + 2 * (1 - k) * k * cx + k * k * p.x, y = (1 - k) * (1 - k) * O.y + 2 * (1 - k) * k * cy + k * k * p.y;
          const tx_ = 2 * (1 - k) * (cx - O.x) + 2 * k * (p.x - cx), ty_ = 2 * (1 - k) * (cy - O.y) + 2 * k * (p.y - cy);
          let ang = Math.atan2(ty_, tx_) * 180 / Math.PI; if (ang > 90) ang -= 180; if (ang < -90) ang += 180;
          e.style.opacity = cl(a / 0.08) * (1 - cl((a - 0.9) / 0.1));
          place(e, x, y, ew, ew * ENVR, `rotate(${ang * 0.45}deg) scale(${0.45 + 0.65 * Math.sin(Math.PI * Math.min(1, a * 1.1))})`);
        }
        // the home: faint until its envelope lands, then it lights up with a pop and a ring
        const b = (t - arr) / 0.35, h = hm[i];
        h.style.color = b >= 0 ? GOLD : '#5d7391'; h.style.opacity = b >= 0 ? 1 : 0.55;
        place(h, p.x, p.y, hs, hs, `scale(${b >= 0 ? eBack(b) * 1.08 : 0.8})`);
        const rr = (t - arr) / 0.45; rg[i].style.opacity = rr >= 0 && rr < 1 ? 0.85 * (1 - rr) : 0; place(rg[i], p.x, p.y, hs * 1.9, hs * 1.9, `scale(${0.4 + 0.8 * eOut(rr)})`);
      });
    };
    L.landed = t => pts.reduce((s, p) => s + (t >= p.t + p.d ? 1 : 0), 0);
    L.last = () => Math.max(...pts.map(p => p.t + p.d));
    return L;
  }

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus), sy (where fy lands)
  const IA = 1672 / 941, SY = P(0.5, 0.2);
  // phone: one tested zoom per picture, the picture sits on the frame's bottom edge (lifted as far as it goes), so every chin is above 40% of the
  // frame and the card slot (40-68%) and the caption below it never cover a face. zoom = 0.61 / (1 - chin level in the picture)
  const PHN = { '01': 1, '02': 1.12, '03': 1.06, '04': 1, '05': 1.43, '06': 1.23, '08': 1.37, '09': 1.15, '10': 1, '13': 1.2 };
  const fixP = (n, p, end) => { if (!K.portrait || !PHN[n] || (p.fx === undefined && p.zm === undefined && p.fy === undefined)) return p; return { ...p, zm: PHN[n] + (end ? 0.04 : 0), fy: 1, sy: 1 }; };
  let pz = 5, curPic = null;
  // ext (optional): {html, fn(t, layer)}: small life details placed in % of the picture, moving with it (screen glow, phone buzz)
  function pic(n, init, ext) {
    init = fixP(n, init);
    const W = VW * U, H = VH * U;
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><div class="pl" style="position:absolute;left:0;top:0;transform-origin:0 0"><img src="${K.art}newcastle-2017/pic${n}.png" decoding="sync" style="position:absolute;left:0;top:0;width:100%;height:100%;max-width:none">${ext ? ext.html : ''}</div></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, sy: SY, ...init } });
    const img = it.node.querySelector('.pl');
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H * st.sy - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
      if (ext) ext.fn(t, img);
    };
    it.n = n;
    return it;
  }
  function scene(t, it, d = 0.5) { shot(t, []); fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }   // a cut clears the overlays
  const move = (it, t, d, p) => to(it, t, d, fixP(it.n, p, true), 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, fixP(it.n, p, true), 'linear');
  // a picture shown from t0 to t1 with one slow move (laptop crop a -> b, phone crop c -> d)
  const play = (n, t0, t1, a, b, c, d, cut = 0.5, ext) => { const it = cut === 0 ? pic(n, P(a, c), ext) : scene(t0, pic(n, P(a, c), ext), cut); drift(it, t0 + cut, Math.max(0.5, t1 - t0 - cut), P(b, d)); return it; };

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
      ${o.l1 ? tx(K.portrait && o.l1s ? o.l1s : o.l1, OT * 1.05, SEC, 700, 'text-wrap:balance') : ''}<div class="num">${tx(o.a, o.size || MAC * P(0.95, 0.72), o.c || GOLD, 800, 'text-wrap:balance;font-variant-numeric:tabular-nums')}</div>${o.l2 ? tx(o.l2, OT * 1.05, o.l2c || TXT, 700, 'text-wrap:balance') : ''}${o.extra || ''}${o.corner || ''}</div>`;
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
      <div style="padding:${p * 0.5}px ${p}px ${p * 0.5}px;text-align:center">${tx((o.subj || P('Summer party invitation', 'Party invitation')) + (o.caret ? `<span class="caret" style="display:inline-block;width:${Math.max(3, OT * 0.09)}px;height:1em;background:${NAVY};vertical-align:-0.12em;margin-left:${OT * 0.08}px;opacity:0"></span>` : ''), OT * P(1.3, 1.15), NAVY, 800, 'text-wrap:balance')}</div>
      <div class="att" style="margin:0 ${p}px ${p}px;display:flex;align-items:center;gap:${OT * 0.35}px;border:${Math.max(2, OT * 0.07)}px solid ${o.attC || '#9fb0c4'};border-radius:${OT * 0.3}px;padding:${OT * 0.3}px ${OT * 0.45}px;background:#fff">${clip(OT * 1.1)}${fileIco(OT * 1.3)}${tx(K.portrait && o.atts ? o.atts : (o.att || 'Attachment'), OT, o.attC ? '#a33a3a' : INK, 800)}</div>
      ${o.pass ? `<div class="pass" style="position:relative;height:${OT * 2}px;margin:0 ${p}px ${p}px;overflow:hidden;border-radius:${OT * 0.3}px;background:#e9eef4"><div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%)">${lens(OT * 1.7)}</div><img class="pe" src="${ENV}" style="position:absolute;left:0;top:50%;width:${OT * 1.9}px;max-width:none;transform:translate(-200%,-50%)"></div>` : ''}
      ${o.send ? `<div style="display:flex;justify-content:flex-end;padding:0 ${p}px ${p}px"><div class="btn" style="padding:${OT * 0.3}px ${OT * 1}px;border-radius:${OT * 0.3}px;background:${GOLD}">${tx('Send', OT * 1.1, INK, 800)}</div></div>` : ''}</div>`;
    return mk(html, xy, props);
  }
  // the spreadsheet: three columns (phone: one column at a time), anonymous grey rows, the count at the foot
  function sheet(o = {}, k = 'M', props = {}) {
    const [box, xy] = at(k), [W] = BX(...box), p = OT * 0.5, f = OT * P(0.95, 1.05);
    const heads = ['Name', 'Address', 'Date of birth'];
    const fr = P('0.9fr 1.2fr 1.7fr', '1fr');
    const icos = [idCard, houseIco, calIco];
    const badge = (k, s) => `<div class="ic" data-k="${k}" style="width:${s}px;height:${s}px;border-radius:50%;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.25);display:flex;align-items:center;justify-content:center;opacity:0">${icos[k](s * 0.66)}</div>`;
    const head = K.portrait
      ? `<div style="position:relative;background:${GOLD};border-radius:${OT * 0.2}px;padding:${OT * 0.2}px ${OT * 0.4}px">${heads.map((h, i) => `<div class="col" data-k="${i}" style="display:${i ? 'none' : 'block'};${FONT}font-weight:800;font-size:${Math.round(f * 1.1)}px;line-height:1.18;color:${INK}">${h}</div>`).join('')}${o.icons ? `<div style="position:absolute;right:${OT * 0.25}px;top:50%;transform:translateY(-50%);width:${OT * 1.5}px;height:${OT * 1.5}px">${[0, 1, 2].map(k => `<div style="position:absolute;inset:0">${badge(k, OT * 1.5)}</div>`).join('')}</div>` : ''}</div>`
      : `<div style="display:grid;grid-template-columns:${fr};gap:${OT * 0.2}px">${heads.map((h, i) => `<div class="col" data-k="${i}" style="border-radius:${OT * 0.2}px;padding:${OT * 0.15}px ${OT * 0.25}px;${FONT}font-weight:800;font-size:${Math.round(f)}px;line-height:1.18;color:${NAVY};white-space:nowrap">${h}</div>`).join('')}</div>`;
    let rows = '';
    const nr = P(4, 1), nc = P(3, 2);
    for (let r = 0; r < nr; r++) rows += `<div class="r${r}" style="display:grid;grid-template-columns:${P(fr, '1fr 1fr')};gap:${OT * 0.3}px;padding:${OT * 0.22}px ${OT * 0.25}px;border-top:2px solid #dfe5ec">${[...Array(nc)].map((_, c) => `<i style="display:block;height:${OT * 0.34}px;width:${55 + ((r * 7 + c * 13) % 40)}%;border-radius:${OT}px;background:#c3ccd8"></i>`).join('')}</div>`;
    const html = `<div style="position:relative;width:${W}px;background:${PAPER};border-radius:${OT * 0.4}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">
      <div style="background:#2f6b4f;margin:${-p}px ${-p}px ${p * 0.6}px;padding:${OT * 0.3}px ${p}px">${tx(o.title || P('Internal spreadsheet', 'Spreadsheet'), OT, '#F6F8FB', 800)}</div>
      ${head}<div style="position:relative">${rows}${o.icons && !K.portrait ? `<div style="position:absolute;inset:0;display:grid;grid-template-columns:${fr};gap:${OT * 0.2}px">${[0, 1, 2].map(k => `<div style="display:flex;align-items:center;justify-content:center">${badge(k, OT * 2.3)}</div>`).join('')}</div>` : ''}</div>
      ${o.outline ? trace('ol1', OT * 0.12, MINT, Math.max(4, OT * 0.13)) + trace('ol2', OT * 0.42, GOLD, Math.max(4, OT * 0.13)) : ''}
      ${o.count ?`<div class="cnt" style="margin-top:${p * 0.5}px;text-align:center;background:rgba(8,14,26,.9);border-radius:${OT * 0.3}px;padding:${OT * 0.2}px">${tx(o.count, OT * P(1.35, 1), GOLD, 800)}</div>` : ''}</div>`;
    return mk(html, xy, props);
  }

  // ============================================================== THE NUMBER  open1-open5  (pic01: a family that got the email, at home)
  const p01a = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.3, fx: 0.47, fy: 0.17 }));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('place1') - 0.5, P({ zm: 1.12, fx: 0.45, fy: 0.42 }, { zm: 1.4, fx: 0.47, fy: 0.17 }));
  // SM01: the number races up to 2,743 while a field of 48 dots opens from the centre; one envelope beside it on "one party invitation"
  const ENW = OT * P(3.2, 2.8);
  const n01 = amt({ a: '2,743', size: MAC * P(1.5, 1.35), l2: 'people', extra: dotGrid(48, 12, P(20, 24), P(12, 13), GOLD, 'dg01'),
    corner: `<div class="envc" style="position:absolute;right:${-ENW * 0.25}px;top:${-ENW * 0.35}px;width:${ENW}px;height:${ENW * ENVR}px;opacity:0">${envImg(ENW)}</div>` }, 'R');
  add(S('open1') - 0.3, n01);
  {
    const num = n01.node.querySelector('.num > div'), dg = [...n01.node.querySelectorAll('.dg01 > i')], envc = n01.node.querySelector('.envc');
    const cols = 12, rows = 48 / cols, tC = S('open1') + 0.1, tE = W_('open2', 'with one party') - 0.1;
    const dl = dg.map((_, i) => { const c = i % cols - (cols - 1) / 2, r = Math.floor(i / cols) - (rows - 1) / 2; return Math.hypot(c / cols, r / rows) / 0.71; });
    also(n01, t => {
      num.textContent = Math.round(2743 * eExpo((t - tC) / 2.6)).toLocaleString('en-US');
      dg.forEach((d, i) => { const a = (t - tC - 0.15 - dl[i] * 1.1) / 0.3; d.style.transform = `scale(${a <= 0 ? 0 : eBack(a)})`; });
      const b = (t - tE) / 0.35; envc.style.opacity = cl(b * 3); envc.style.transform = `scale(${b <= 0 ? 0 : eBack(b)}) rotate(-8deg)`;
    });
  }
  caps('open2', [[null, P('Their details were sent out by mistake', 'Details sent out by mistake')], ['with one party', 'With one party invitation', GOLD]]);
  shot(S('open3') - 0.1, [cap('Not an attack. Nobody broke in.', MINT)]);
  const mo4 = mail({}, 'R');
  shot(S('open4') - 0.1, [mo4, cap(P('One friendly invitation. One wrong file.', 'One invitation. One wrong file.'), GOLD)]);
  {   // life detail: the invitation, then the file, each give one small pulse
    const sub = mo4.node.querySelector('.att').previousElementSibling, att = mo4.node.querySelector('.att');
    also(mo4, t => { const a = (t - S('open4') - 0.3) / 0.35, b = (t - W_('open4', 'one wrong file')) / 0.35;
      sub.style.transform = a > 0 && a < 1 ? `scale(${1 + 0.04 * Math.sin(Math.PI * a)})` : '';
      if (b > 0 && b < 1) att.style.transform += ` scale(${1 + 0.05 * Math.sin(Math.PI * b)})`; });
  }
  shot(S('open5') - 0.1, [cap('The Wrong Attachment', TXT, { pre: 'A true story · scenes rebuilt', size: CAP * 1.12 })]);

  // ============================================================== AN ORDINARY JOB  place1-place5  (pic02: the employee and a colleague with the party picture)
  // life detail (place5): the monitor glows softly and a text caret blinks on it
  const glow02 = { html: `<div class="gl" style="position:absolute;left:74%;top:48%;width:26%;height:38%;background:radial-gradient(closest-side, rgba(175,215,255,.6), rgba(175,215,255,0));opacity:0"></div><i class="ca" style="position:absolute;display:block;left:83.5%;top:61%;width:0.45%;height:4%;background:#eaf5ff;opacity:0"></i>`,
    fn: (t, n) => { const on = cl((t - S('place5')) / 0.5) * (1 - cl((t - E('place5') - 0.3) / 0.4)); n.querySelector('.gl').style.opacity = on * (0.7 + 0.3 * Math.sin(t * 2.6)); n.querySelector('.ca').style.opacity = on * (Math.floor(t * 2.2) % 2 ? 0 : 0.95); } };
  const p02 = play('02', S('place1') - 0.5, S('place3'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.15, fx: 0.52, fy: 0.32 }, { zm: 1.2, fx: 0.52, fy: 0.32 }, 0.5, glow02);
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
  const m0 = mail({ caret: 1 }, 'R', { att: 0 });
  shot(S('mail2') - 0.1, [m0, cap('Each one: an email invitation')]);
  { const ca = m0.node.querySelector('.caret'); also(m0, t => { ca.style.opacity = t > S('mail2') && t < S('mail3') && Math.floor(t * 2.2) % 2 === 0 ? 1 : 0; }); }   // life detail: typing caret
  to(m0, S('mail3') + 0.6, 0.5, { att: 1 }, 'out');
  caps('mail3', [[null, 'The employee adds a file'], ['This is called', 'This is called an attachment', GOLD]]);
  caps('mail4', [[null, P('A file that travels inside an email', 'A file inside an email'), GOLD], ['like a paper', P('Like a paper inside an envelope', 'Like paper in an envelope')]]);
  stuff(m0, W_('mail4', 'like a paper') - 0.2, 1);                            // SM02: the paper goes into the envelope
  const mS = mail({ send: 1 }, 'R');
  shot(S('mail5') - 0.1, [mS, cap('The mouse moves to Send')]);
  mouse(mS, S('mail5') + 0.1, S('turn') - 0.1, [[0, 0, 'in'], [S('mail5') + 0.3, 1.3, 'btn']]);       // life detail: the mouse glides to Send, no click
  drift(p03a, S('mail5'), E('turn') - S('mail5') + 0.5, P({ zm: 1.25, fx: 0.5, fy: 0.65, sy: 0.5 }, { zm: 1.05, fx: 0.42, fy: 0.3 }));
  // YOUR TURN: hold on the hand above the mouse (phone: the face on top, the question in the middle, the mouse below)
  shot(S('turn') - 0.1, [cap('Now stop. What would you do?', TXT, { pre: 'Your turn', size: CAP * 1.08, xy: P([71, 52], [50, 70]), w: P(46, 96) })]);

  // ============================================================== SEND  act1-act3  (pic03 the click, pic04 the parent at home)
  const mS2 = mail({ send: 1 }, 'R');
  shot(S('act1') - 0.3, [mS2, cap('The employee pressed Send.', RED)]);
  const TCK = W_('act1', 'The employee pressed') + 0.9;
  to(mS2, TCK, 0.15, { pr: 1 });
  mouse(mS2, S('act1') - 0.1, S('act2') - 0.1, [[0, 0, 'in'], [S('act1') + 0.5, 1.4, 'btn']], [TCK]);          // the click, with a ripple
  const p04a = play('04', S('act2') - 0.4, E('act3') + 0.3, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.58, fy: 0.4 }, { zm: 1.15, fx: 0.64, fy: 0.17 }, { zm: 1.22, fx: 0.62, fy: 0.17 }, 0.4);
  void p04a;
  // SM03: the burst. Homes avoid the "77" card; homes under the mail window and the caption get their envelope last
  const B3 = burst(mS2, TCK + 0.12, 2.4, E('act2'),
    P([[0.12, 0.1, 0.48, 0.48]], [[0, 0.38, 1, 0.79]]),
    P([[0.58, 0.1, 0.98, 0.66], [0.15, 0.82, 0.85, 0.98]], [[0, 0.78, 1, 1]]),
    P([0.03, 0.05, 0.97, 0.95], [0.06, 0.03, 0.94, 0.96]));
  const a77 = amt({ l1: 'The emails went out to', a: '77', size: MAC * P(1.5, 1.35), l2: 'people' }, 'L');
  shot(S('act2') - 0.1, [a77]);
  { const num = a77.node.querySelector('.num > div'), nb = a77.node.querySelector('.num');
    also(a77, t => { const k = B3.landed(t); num.textContent = k; const b = (t - B3.last()) / 0.4; nb.style.transform = b > 0 && b < 1 ? `scale(${1 + 0.18 * Math.sin(Math.PI * b)})` : ''; }); }
  const mR = mail({ head: 'Inbox · new email', att: 'Attachment: the wrong file', atts: 'The wrong file', attC: '#d06060' }, 'L');
  shot(S('act3') - 0.1, [mR, cap('And the file went with them.')]);
  say(W_('act3', 'It was the wrong') - 0.1, cap('It was the wrong one.', RED, { size: CAP * 1.05 }));

  // ============================================================== THE LIST  rev1-rev5  (pic05: the parent reads it, the child plays)
  const p05a = play('05', S('rev1') - 0.4, E('rev5'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.3, fy: 0.35 }, { zm: 1.28, fx: 0.3, fy: 0.35 }, 0.4);
  void p05a;
  const sh1 = sheet({ count: '2,743 people', icons: 1 }, 'S5', { cnt: 0 });
  shot(S('rev1') - 0.1, [sh1, cap('An internal spreadsheet', GOLD)]);
  {   // life detail (rev1): one row is selected. SM04: on rev4 a flat icon for each kind of detail; a red ring round the calendar on "birthdays"
    const r0 = sh1.node.querySelector('.r0'), ic = [...sh1.node.querySelectorAll('.ic')];
    const tI = [W_('rev4', 'names') - 0.1, W_('rev4', 'addresses') - 0.1, W_('rev4', 'dates of birth') - 0.1], tB = W_('rev4', 'including the birthdays');
    also(sh1, t => {
      const on = t > S('rev1') + 0.8 && t < S('rev2');
      r0.style.outline = on ? `${Math.max(3, OT * 0.09)}px solid ${GOLD}` : 'none'; r0.style.outlineOffset = '-2px'; r0.style.background = on ? 'rgba(242,196,107,.25)' : '';
      ic.forEach(e => { const k = +e.dataset.k, a = (t - tI[k]) / 0.3, vis = a > 0 && (!K.portrait || k === 2 || t < tI[k + 1]);
        e.style.opacity = vis ? cl(a * 3) : 0; e.style.transform = `scale(${vis ? eBack(a) : 0})`;
        if (k === 2) { const b = (t - tB) / 0.55; e.style.boxShadow = b > 0 ? `0 0 0 ${OT * 0.16 * eSin(b)}px ${RED}, 0 0 ${OT * 0.6}px rgba(255,138,128,${0.7 * eSin(b)})` : '0 3px 10px rgba(0,0,0,.25)'; } });
    });
  }
  say(W_('rev1', 'A table made') - 0.1, cap(P("For the council's own work only", 'For council work only')));
  to(sh1, S('rev2') + 0.4, 0.4, { cnt: 1 });
  say(S('rev2') - 0.1, cap('The details of 2,743 people', GOLD));
  caps('rev3', [[null, 'Children who had been adopted', GOLD], ['Their parents', 'Their parents'], ['And the social', 'And their social workers']]);
  set(sh1, W_('rev4', 'names') - 0.1, { c: 0 }); set(sh1, W_('rev4', 'addresses') - 0.1, { c: 1 }); set(sh1, W_('rev4', 'dates of birth') - 0.1, { c: 2 });
  caps('rev4', [[null, P('Names, addresses, dates of birth', 'Names, addresses, birth dates')], ['including the birthdays', P("Even the adopted children's birthdays", "Even the children's birthdays"), RED]]);
  shot(S('rev5') - 0.1, [cap('77 people got a list never meant for them', RED)]);

  // ============================================================== HOW IT ENDED  end1-end7  (pic06: the employee, the colleague on the phone)
  // life detail (end3, after SM05): the colleague's phone gives one small buzz
  const tBz = W_('end3', 'opened a helpline') + 0.2;
  const buzz06 = { html: `<svg class="bz" viewBox="0 0 20 30" style="position:absolute;left:84.5%;top:19%;width:4.5%;height:14%;opacity:0;overflow:visible" fill="none" stroke="${GOLD}" stroke-width="2.6" stroke-linecap="round"><path d="M4 9 Q8 15 4 21"/><path d="M10 5 Q16 15 10 25"/></svg>`,
    fn: (t, n) => { const a = (t - tBz) / 0.7, e = n.querySelector('.bz'); e.style.opacity = a > 0 && a < 1 ? Math.sin(Math.PI * a) : 0; e.style.transform = `translateX(${a > 0 && a < 1 ? Math.sin(t * 70) * 3 : 0}px)`; } };
  const p06a = play('06', S('end1') - 0.5, S('end5'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1.15, fx: 0.3, fy: 0.35 }, { zm: 1.15, fx: 0.3, fy: 0.35 }, 0.5, buzz06);
  caps('end1', [[null, 'The council said sorry', GOLD], ['I am truly sorry', '“I am truly sorry for the distress caused to all those affected.”', TXT, { size: CAP * 0.95 }]]);
  caps('end2', [[null, 'Human error, it said', GOLD], ['and a failure', 'Its usual procedures were not followed', RED]]);
  if (K.portrait) move(p06a, W_('end3', 'It began') - 0.3, 1.4, { fx: 0.73 });
  // SM05: the 77 copies (dots) under the request; one wave sweeps over them and fades, every dot stays
  const a05 = amt({ l1: 'All 77 people were asked', a: 'Delete the file', size: MAC * P(0.8, 0.7), extra: dotGrid(77, 11, P(15, 18), P(10, 12), RED, 'dg05', true) }, 'C6');
  shot(S('end3') - 0.1, [a05]);
  { const dg = a05.node.querySelector('.dg05'), wv = dg.querySelector('.wv'), tW = W_('end3', 'delete the file') - 0.1, tGo = W_('end3', 'It began') - 0.4;
    also(a05, t => {
      const a = (t - tW) / 0.9; wv.style.opacity = a > 0 && a < 1.45 ? 1 - cl((a - 0.55) / 0.45) : 0; wv.style.transform = `translateX(${lerp(-110, 240, eOut(a))}%)`;
      if (K.portrait) { const g = cl((t - tGo) / 0.35); dg.style.maxHeight = `${(1 - g) * 400}px`; dg.style.opacity = 1 - g; dg.style.paddingTop = dg.style.paddingBottom = `${(1 - g) * 12}px`; }   // phone: make room for the longer caption
    }); }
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
  // SM06: the same path to Send as before, but the mouse stops just short of it, holds still, then goes to the attachment and opens it
  const tStop = W_('back2', 'the employee stops') + 0.15;
  mouse(mB, S('back2') + 0.1, S('back3') - 0.1, [[0, 0, 'in'], [tStop - 1.5, 1.5, 'near', a => a], [tStop + 0.8, 0.45, 'att', eSin]], [tStop + 1.4]);
  drift(p03b, S('back3'), dur('back3'), P({ zm: 1.1, fx: 0.55, fy: 0.45 }, { zm: 1.1, fx: 0.42, fy: 0.3 }));
  const sh2 = sheet({ outline: 1 }, 'M');
  shot(S('back3') - 0.1, [sh2, cap(P('They open the attachment and look inside', 'They open it and look inside'), MINT)]);
  // first outline: "They check what it is". The second (the colleague's check): laptop round the screen the colleague points at (pic09), phone (screen out of the crop) on the sheet
  { const o1 = sh2.node.querySelector('.ol1'), o2 = sh2.node.querySelector('.ol2'), t1 = W_('back3', 'They check') - 0.1, t2 = E('back3') - 0.9;
    also(sh2, t => { traceSet(o1, cl((t - t1) / 0.65)); if (K.portrait) traceSet(o2, eOut((t - t2) / 0.45)); }); }
  // life detail (back6): the screen glows again
  const tAsk = W_('back4', 'So they ask') + 0.2, tWrong = S('back5') - 0.1;
  const glow09 = { html: `<div class="gl" style="position:absolute;left:70%;top:8%;width:30%;height:80%;background:radial-gradient(closest-side, rgba(200,230,255,.55), rgba(200,230,255,0));opacity:0"></div>
      <div style="position:absolute;left:75%;top:13%;width:19%;height:70%">${trace('ol9', 0, GOLD, 9)}</div>`,
    fn: (t, n) => { n.querySelector('.gl').style.opacity = cl((t - S('back6')) / 0.8) * (0.75 + 0.25 * Math.sin(t * 2));
      const o = n.querySelector('.ol9'); traceSet(o, K.portrait ? 0 : eOut((t - tAsk) / 0.45), t > tWrong ? RED : GOLD); o.style.opacity = 1 - cl((t - E('back5') - 0.2) / 0.4); } };
  const p09a = play('09', S('back4') - 0.4, E('back6') + 0.3, { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.48, fy: 0.42 }, { zm: 1.15, fx: 0.46, fy: 0.35 }, { zm: 1.2, fx: 0.47, fy: 0.34 }, 0.4, glow09);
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
  to(ico, S('idea5b') + 0.1, 0.2, { s: 1.04 }, 'out'); to(ico, S('idea5b') + 0.3, 0.3, { s: 1 });       // life detail: the statistic, emphasised as a whole
  // the four steps: one step, one picture
  const p03c = play('03', S('idea6') - 0.4, E('idea8'), { zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.52, fy: 0.55 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, { zm: 1.1, fx: 0.42, fy: 0.3 }, 0.4);
  void p03c;
  shot(S('idea6') - 0.1, [cap('It happens in four steps', GOLD, { size: CAP * 1.1 })]);
  // SM07, one step at a time in the same place: 1 the file goes into the envelope fast, 2 the envelope passes the magnifying glass without slowing,
  // 3 one envelope becomes six, 4 a return arrow sets off, stops and fades while the six stay
  const m7 = mail({}, 'R');
  shot(S('idea7') - 0.1, [m7, cap('One: a file attached in a hurry')]);
  stuff(m7, S('idea7') + 0.25, 1.5);
  const m8 = mail({ att: 'Attachment: not opened', atts: 'Not opened', attC: '#d06060', pass: 1 }, 'R');
  shot(S('idea8') - 0.1, [m8, cap('Two: nobody opens it to look', RED)]);
  { const pe = m8.node.querySelector('.pe'), box = m8.node.querySelector('.pass'), tP = S('idea8') + 0.5;
    also(m8, t => { const a = (t - tP) / 1.1, w = box.offsetWidth, ew = pe.offsetWidth; pe.style.transform = `translate(${lerp(-ew * 1.1, w + ew * 0.1, cl(a))}px,-50%)`; }); }
  play('04', S('idea9') - 0.4, E('idea9') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.58, fy: 0.4 }, { zm: 1.15, fx: 0.64, fy: 0.17 }, { zm: 1.22, fx: 0.62, fy: 0.17 }, 0.4);
  const FW = OT * P(1.9, 1.7);
  const fan = (cls, fw = FW) => `<div class="${cls}" style="position:relative;height:${fw * 1.25}px;width:100%">${[...Array(6)].map(() => envImg(fw, 'fn', 'left:50%;top:50%;filter:drop-shadow(0 3px 5px rgba(0,0,0,.4))')).join('')}</div>`;
  const fanSet = (box, a, sp = 0.98, fw = FW) => [...box.children].forEach((e, i) => { const c = i - 2.5; e.style.transform = `translate(-50%,-50%) translate(${c * fw * sp * a}px,${Math.abs(c) * fw * 0.07 * a}px) rotate(${c * 9 * a}deg)`; });
  const a9 = amt({ a: 'Many people', l2: 'at once', extra: fan('f9') }, 'L');
  shot(S('idea9') - 0.1, [a9, cap(P('Three: it goes to many people at once', 'Three: many people at once'))]);
  { const f = a9.node.querySelector('.f9'), t0 = S('idea9') + 0.3; also(a9, t => fanSet(f, eExpo((t - t0) / 0.5))); }
  play('08', S('idea10') - 0.4, E('idea10') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.45, fy: 0.48 }, { zm: 1.25, fx: 0.36, fy: 0.37 }, { zm: 1.3, fx: 0.38, fy: 0.37 }, 0.4);
  const [b10] = BX(P(40, 88), 10), AW = b10 * 0.4, FW2 = OT * P(2.6, 2.0);
  const a10 = put(`<div style="position:relative;width:${b10}px;box-sizing:border-box;background:rgba(8,14,26,.86);border-radius:${OT * 0.4}px;box-shadow:0 18px 50px rgba(0,0,0,.5);padding:${OT * 1.5}px ${OT * 0.6}px ${OT * 0.7}px;display:flex;align-items:center;justify-content:space-between">
      <div style="flex:none">${monIco(OT * P(3.2, 2.8))}</div><div style="flex:none;width:${b10 * 0.6}px">${fan('f10', FW2)}</div>
      <svg class="ar" width="${AW}" height="${OT * 1.8}" viewBox="0 0 100 40" style="position:absolute;left:${b10 * 0.45 - AW * 0.5}px;top:${OT * 0.25}px;overflow:visible" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M95 34 Q50 -6 10 26"/><path d="M6 10 L10 26 L27 26"/></svg></div>`,
    P([66, 21], [50, 42]), { anchor: ANCH });
  shot(S('idea10') - 0.1, [a10, cap('Four: it cannot be taken back', RED, { size: CAP * 1.08 })]);
  { const f = a10.node.querySelector('.f10'), ar = a10.node.querySelector('.ar'), t0 = S('idea10') + 0.4;
    fanSet(f, 1, P(0.55, 0.5), FW2);
    a10.fn = t => { const a = (t - t0) / 0.8; ar.style.opacity = a <= 0 ? 0 : 1 - cl((a - 1.2) / 0.6); ar.style.transform = `translateX(${a <= 0 ? AW * 0.35 : lerp(AW * 0.35, -AW * 0.05, eOut(a))}px)`; }; }
  // the warning signs, on the spreadsheet at home
  play('05', S('idea11') - 0.4, E('idea11') + 0.3, { zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1.12, fx: 0.42, fy: 0.45 }, { zm: 1.2, fx: 0.3, fy: 0.35 }, { zm: 1.26, fx: 0.3, fy: 0.35 }, 0.4);
  shot(S('idea11') - 0.1, [sheet({ count: 'Thousands of names' }, 'S5')]);
  caps('idea11', [[null, 'Warning sign: a big file', RED], ['lots of names', 'Warning sign: lots of names', RED], ['and many people', P('Warning sign: many people receiving it', 'Warning sign: many receivers'), RED]]);
  // the defence
  play('03', S('idea12') - 0.4, E('idea12') + 0.3, { zm: 1.1, fx: 0.55, fy: 0.5 }, { zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.42, fy: 0.3 }, { zm: 1.05, fx: 0.42, fy: 0.3 }, 0.4);
  const sh12 = sheet({ outline: 1 }, 'M');
  { const o1 = sh12.node.querySelector('.ol1'); also(sh12, t => traceSet(o1, cl((t - S('idea12') - 0.6) / 0.65))); }   // life detail: a selection outline round the opened file
  shot(S('idea12') - 0.1, [sh12, cap(P('Open the attachment. Read it. Then Send.', 'Open it. Read it. Then Send.'), MINT, { pre: 'The defence' })]);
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
