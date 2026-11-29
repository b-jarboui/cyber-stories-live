// bribe-refused-2020 "One Million Dollars to Say Yes". Design: lessons/bribe-refused-2020/designB-chatgpt.md (Stage B); ideas: ideaA-chatgpt-v2.md.
// One big literal object per beat (promise note, bag, cups, spare phone, desk telephone, windscreen...), each replacing the last: no lists.
// People: cast pictures only (p6 employee, p8 HR manager, p1/p7/p5 grand jury). The stranger never has a face: only his hand, bag, passport, key and cups.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1426', OBJ = '#23364D', DOC = '#E8EDF3', IVORY = '#F7F1E1', MONEY = '#E9B85B', RED = '#E26464', MINT = '#51C99B',
    TXT = '#F5F7FA', SEC = '#91A5BC', INK = '#16243a', NAVY = '#22365a', TAN = '#B08D63', SAGE = '#5E8C6A', SKIN = '#c48d66', SKIN2 = '#b47c57', DRED = '#b23b3b';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, centre x/y from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h, asp) => { let W = w / 100 * VW * U, H = h / 100 * VH * U; if (asp) { if (W / H > asp) W = H * asp; else H = W / asp; } return [Math.round(W), Math.round(H)]; };
  let zc = 200;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(52, 88), OT = P(34, 60), BIGN = P(130, 150);          // caption 6%+, object text 4%+ of frame height
  const OXY = P([50, 42], [50, 42]), CXY = P([50, 95.5], [50, 96]);
  // every caption sits on a soft dark band at the bottom, so it reads over the pictures
  const band = (inner, maxW, sz) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.82);border-radius:${sz * 0.34}px;padding:${sz * 0.22}px ${sz * P(0.5, 0.3)}px ${sz * 0.26}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => { const sz = o.size || CAP; return put(band(`${o.pre ? tx(o.pre, OT, MONEY, 800, 'margin-bottom:6px') : ''}${tx(s, sz, c, 800)}`, (o.w || P(90, 96)) / 100 * VW * U, sz), o.xy || CXY, { anchor: 'b' }); };

  // ------------------------------------------------------------ the illustrated scenes (rule 14): web/art/bribe-refused-2020/scNN.png, full frame, slow push-in or pan
  // sc01 phone slid across (offer6), sc02 he tells a colleague (act1), sc03 he refuses (back3), sc04 he reports to his manager (back4),
  // sc05 the two men at the bar table (meet4), sc06 the note slid across (offer4). Objects sit on DIMMED crops without faces.
  const IA = 1672 / 941;
  let pz = 3, curPic = null;
  function pic(n, init, veil = 0) {
    const PW = VW * U, PH = VH * U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:${BG}"><img src="${K.art}bribe-refused-2020/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0">${veil ? `<div style="position:absolute;inset:0;background:rgba(11,20,38,${veil})"></div>` : ''}</div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(PW, PH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(PW - iw, PW / 2 - st.fx * iw)), y = Math.min(0, Math.max(PH - ih, PH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  function scene(t, it, d = 0.5) { if (curPic) { fadeIn(it, t, d); fadeOut(curPic, t + d + 0.02, 0.05); } else set(it, 0, { o: 1 }); curPic = it; return it; }
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  // a main scene: picture n from crop a to crop b over [t0, t1]; a and b are [laptop, phone]
  function main(t0, t1, n, a, b) { const it = scene(t0, pic(n, P(...a))); drift(it, Math.max(0, t0), t1 - t0, P(...b)); return it; }
  // dimmed background crops WITHOUT faces, behind the objects: [picture, laptop crop, phone crop]
  const B = {
    note6: ['06', { zm: 2.6, fx: 0.47, fy: 0.86 }, { zm: 1.5, fx: 0.47, fy: 0.8 }],     // the folded note and his hand on the bar table
    bar5: ['05', { zm: 5, fx: 0.95, fy: 0.14 }, { zm: 2.2, fx: 0.95, fy: 0.2 }],        // bottles and lamps behind the bar
    plant5: ['05', { zm: 3.6, fx: 0.49, fy: 0.3 }, { zm: 1, fx: 0.49, fy: 0.5 }],       // the plant and lamp between them
    win2: ['02', { zm: 4, fx: 0.48, fy: 0.2 }, { zm: 1, fx: 0.48, fy: 0.5 }],           // the office window
    shelf2: ['02', { zm: 6, fx: 0.07, fy: 0.3 }, { zm: 2, fx: 0.06, fy: 0.35 }],        // the office shelves
    cab4: ['04', { zm: 7, fx: 0.95, fy: 0.5 }, { zm: 2.3, fx: 0.95, fy: 0.5 }],         // the filing cabinet
    win1: ['01', { zm: 4, fx: 0.48, fy: 0.2 }, { zm: 1, fx: 0.48, fy: 0.5 }],           // the window in the first office
    win3: ['03', { zm: 4, fx: 0.48, fy: 0.2 }, { zm: 1, fx: 0.5, fy: 0.5 }],
  };
  function bg(t, k, d = 0.5, veil = 0.6) {
    const [n, l, p] = B[k], init = P(l, p), it = scene(t, pic(n, init, veil), d);
    drift(it, Math.max(0, t), 9, { zm: init.zm * 1.07 }); return it;
  }

  // ------------------------------------------------------------ shots: the old object leaves (0.2 s), then the new one comes in
  let cur = [];
  function shot(t, list, { d = 0.35, scale = 0.97 } = {}) {
    for (const it of cur) if (!list.includes(it)) fadeOut(it, t, 0.2);
    for (const it of list) if (!cur.includes(it)) fadeIn(it, t + 0.2, d, scale ? { scale } : {});
    cur = list;
  }
  const add = (t, it) => { if (!cur.includes(it)) { fadeIn(it, t, 0.35, { scale: 0.97 }); cur = [...cur, it]; } return it; };
  const drop = (t, it) => { fadeOut(it, t, 0.2); cur = cur.filter(x => x !== it); };
  const swap = (t, a, b) => { drop(t, a); add(t + 0.22, b); };

  // every object binds a few props: [data-k] = opacity, [data-tx] = sideways move (px per unit)
  function mk(html, xy, props = {}, o = {}) {
    const it = put(html, xy, { props, ...o });
    const ks = [...it.node.querySelectorAll('[data-k]')], xs = [...it.node.querySelectorAll('[data-tx]')], ys = [...it.node.querySelectorAll('[data-ty]')];
    if (ks.length || xs.length || ys.length) it.fn = (t, st) => {
      ks.forEach(e => { const v = st[e.dataset.k]; if (v !== undefined) e.style.opacity = Math.max(0, Math.min(1, v)); });
      xs.forEach(e => { const v = st[e.dataset.tx]; if (v !== undefined) e.style.transform = `translateX(${v * +e.dataset.px}px)`; });
      ys.forEach(e => { const v = st[e.dataset.ty]; if (v !== undefined) e.style.transform = `translateY(${v * +e.dataset.py}px)`; });
    };
    return it;
  }
  const bars = (n, lh, col = '#b9c5d4') => Array.from({ length: n }, (_, i) => `<div style="height:${lh * 0.34}px;width:${[92, 78, 86, 64, 90, 72][i % 6]}%;margin-bottom:${lh * 0.5}px;border-radius:${lh}px;background:${col}"></div>`).join('');

  // ------------------------------------------------------------ the desk: one surface under every object (no empty bottom)
  const [DKW, DKH] = [VW * U * 1.02, VH * U * P(0.31, 0.35)];
  // (the old navy desk is gone: every moment now stands on a picture)

  // ------------------------------------------------------------ small drawings
  const cog = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><g fill="${c}"><circle cx="20" cy="20" r="11"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="17" y="3" width="6" height="9" rx="1.5" transform="rotate(${a} 20 20)"/>`).join('')}</g><circle cx="20" cy="20" r="5" fill="#1b2f4d"/></svg>`;
  const plane = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" fill="${c}"/></svg>`;
  const handset = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="${c}"/></svg>`;
  // a hand with its sleeve, pointing down (sleeve at the top); the stranger's sleeve is charcoal, the employee's is teal
  const handV = (W, sleeve = '#2b2f3a', cuff = '#4a5162') => `<svg width="${W}" height="${W * 160 / 60}" viewBox="0 0 60 160"><rect x="8" y="0" width="44" height="112" fill="${sleeve}"/><rect x="6" y="104" width="48" height="12" rx="3" fill="${cuff}"/>
    <path d="M12 116 H48 V140 Q48 152 38 152 H22 Q12 152 12 140Z" fill="${SKIN}"/><g fill="${SKIN2}"><rect x="14" y="140" width="7" height="18" rx="3.5"/><rect x="22.5" y="142" width="7" height="18" rx="3.5"/><rect x="31" y="142" width="7" height="18" rx="3.5"/><rect x="39.5" y="140" width="7" height="16" rx="3.5"/></g></svg>`;
  // a hand pointing left (sleeve to the right)
  const handH = (H, sleeve = '#2b2f3a', cuff = '#4a5162') => `<svg width="${H * 160 / 60}" height="${H}" viewBox="0 0 160 60" style="display:block"><rect x="48" y="8" width="112" height="44" fill="${sleeve}"/><rect x="44" y="6" width="12" height="48" rx="3" fill="${cuff}"/>
    <path d="M48 12 V48 H20 Q8 48 8 38 V22 Q8 12 20 12Z" fill="${SKIN}"/><g fill="${SKIN2}"><rect x="1" y="14" width="18" height="7" rx="3.5"/><rect x="0" y="22.5" width="18" height="7" rx="3.5"/><rect x="0" y="31" width="18" height="7" rx="3.5"/><rect x="2" y="39.5" width="16" height="7" rx="3.5"/></g></svg>`;

  // ------------------------------------------------------------ the promise note (ivory paper, the amount in navy)
  function noteHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.08, a = o.amt ?? '$1,000,000';
    const amt = Math.max(OT * 1.5, Math.min(W * 0.15, H * 0.28) * Math.min(1, 10.5 / a.length));
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${IVORY};border-radius:${Math.min(W, H) * 0.02}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:${p * 0.3}px;text-align:center">
      <div style="position:absolute;left:50%;top:${-H * 0.02}px;transform:translateX(-50%) rotate(-3deg);width:${W * 0.22}px;height:${H * 0.09}px;background:rgba(233,184,91,.55)"></div>
      <div style="position:absolute;left:0;right:0;top:50%;border-top:2px dashed rgba(34,54,90,.13)"></div>
      ${tx(a, amt, NAVY, 800)}
      ${o.sub ? `<div data-k="s1">${tx(o.sub, OT * 1.4, '#9a6b12', 800)}</div>` : ''}
      ${o.cond ? `<div data-k="s2" style="border-top:${Math.max(3, OT * 0.08)}px solid ${NAVY};padding-top:${p * 0.25}px">${tx(o.cond, OT * 1.2, DRED, 800)}</div>` : ''}</div>`;
  }
  const NOTEB = P([70, 58], [92, 36]);
  const note = (o = {}, b = NOTEB, xy = OXY, props = {}) => { const [W, H] = BX(...b); return mk(noteHtml(W, H, o), xy, { s1: 1, s2: 1, ...props }, { r: o.r ?? 1.5 }); };
  // the stranger's hand holding a small note, pointing left (towards the employee)
  function handNote(b, xy, txt = '$1,000,000') {
    const [W, H] = BX(...b), nw = W * 0.6, f = Math.max(OT, Math.min(nw / 6.2, H * 0.4));
    return mk(`<div style="display:flex;align-items:center;width:${W}px;height:${H}px">
      <div style="flex:none;width:${nw}px;height:${H * 0.86}px;background:${IVORY};border-radius:${H * 0.05}px;box-shadow:0 12px 30px rgba(0,0,0,.5);display:grid;place-items:center;transform:rotate(-4deg)">${tx(txt, f, NAVY, 800)}</div>
      <div style="flex:none;margin-left:${-W * 0.05}px">${handH(H * 0.62)}</div></div>`, xy);
  }

  // ------------------------------------------------------------ the work computer and its screens
  function monitor(W, H, inner, col = '#2b3c55') {
    const mh = H * 0.86, pad = W * 0.022, sw = W - 2 * pad, sh = mh - 2 * pad;
    return `<div style="position:relative;width:${W}px;height:${H}px"><div style="width:${W}px;height:${mh}px;background:${col};border-radius:${pad * 1.3}px;padding:${pad}px;box-sizing:border-box;box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373">
      <div style="position:relative;width:${sw}px;height:${sh}px;border-radius:${pad * 0.5}px;overflow:hidden;white-space:normal">${inner(sw, sh)}</div></div>
      <div style="position:absolute;left:${W * 0.45}px;top:${mh}px;width:${W * 0.1}px;height:${H * 0.1}px;background:#2f4664"></div>
      <div style="position:absolute;left:${W * 0.3}px;bottom:0;width:${W * 0.4}px;height:${H * 0.05}px;border-radius:${H * 0.02}px;background:#2f4664"></div></div>`;
  }
  const MONB = P([76, 74], [94, 56]);
  const mon = (inner, props = {}, b = MONB, xy = OXY, col) => { const [W, H] = BX(...b, 1.32); return mk(monitor(W, H, inner, col), xy, props); };
  const dark = `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#1d3556,#0f1c30)"></div>`;
  const docIcon = (w, lbl, f, lc = TXT) => `<div style="display:flex;flex-direction:column;align-items:center;gap:${f * 0.3}px"><div style="position:relative;width:${w}px;height:${w * 1.25}px;background:${DOC};border-radius:${w * 0.06}px;clip-path:polygon(0 0,72% 0,100% 22%,100% 100%,0 100%)"><div style="position:absolute;left:13%;right:13%;top:30%">${[0.9, 0.7, 0.85, 0.6].map(x => `<div style="height:${w * 0.065}px;width:${x * 100}%;margin-bottom:${w * 0.075}px;border-radius:9px;background:#8ea2bb"></div>`).join('')}</div></div>${lbl ? tx(lbl, f, lc, 700, 'text-align:center') : ''}</div>`;
  const progIcon = (w, lbl, f, col = RED) => `<div style="display:flex;flex-direction:column;align-items:center;gap:${f * 0.3}px"><div style="width:${w * 1.2}px;height:${w}px;border-radius:${w * 0.1}px;background:#1b2f4d;border:${Math.max(3, w * 0.04)}px solid ${col};overflow:hidden;box-sizing:border-box"><div style="height:${w * 0.2}px;background:${col}"></div><div style="display:grid;place-items:center;height:${w * 0.72}px">${cog(w * 0.5, col)}</div></div>${tx(lbl, f, col === RED ? '#ff9090' : col, 800, 'text-align:center')}</div>`;
  const chipH = (s, bg, c = INK, f = OT) => `<div style="display:inline-block;background:${bg};border-radius:${f * 0.25}px;padding:${f * 0.15}px ${f * 0.45}px">${tx(s, f, c, 800)}</div>`;
  const tagAt = s => `<div style="position:absolute;left:4%;top:5%">${chipH(s, MONEY)}</div>`;
  // the desktop: one company document, and (key pg) the harmful program beside it
  const scrProgDoc = lbl => (sw, sh) => { const w = Math.min(sw * 0.2, sh * 0.3); return dark +
    `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:space-evenly">${docIcon(w, 'Staff records', OT)}<div data-k="pg">${progIcon(w, lbl, OT)}</div></div>`; };
  // one big company document (staff records), with an optional chip
  const scrDoc = (chip, chipC = MINT) => (sw, sh) => { const f = OT * 1.15, lh = Math.max(OT * 0.9, sh * 0.075);
    return `<div style="position:absolute;inset:0;background:#c9d5e3"></div>
      <div style="position:absolute;left:8%;right:8%;top:6%;bottom:0;background:#fff;border-radius:${sh * 0.02}px ${sh * 0.02}px 0 0;padding:${sh * 0.05}px ${sw * 0.05}px;box-sizing:border-box;overflow:hidden">
        <div style="border-bottom:${Math.max(3, f * 0.08)}px solid ${NAVY};padding-bottom:${f * 0.25}px;margin-bottom:${f * 0.4}px">${tx('Staff records', f, NAVY, 800)}</div>
        ${Array.from({ length: 12 }, (_, i) => `<div style="display:flex;align-items:center;gap:${lh * 0.4}px;height:${lh}px"><i style="flex:none;width:${lh * 0.6}px;height:${lh * 0.6}px;border-radius:50%;background:#b9c5d4"></i><i style="height:${lh * 0.3}px;width:${[60, 48, 66, 54][i % 4]}%;border-radius:${lh}px;background:#d3dbe6"></i></div>`).join('')}</div>
      ${chip ? `<div data-k="ch" style="position:absolute;right:5%;bottom:7%">${chipH(chip, chipC, '#fff')}</div>` : ''}`; };
  // the harmful program running (one window)
  const scrMal = lbl => (sw, sh) => { const f = Math.max(OT * 1.2, Math.min(sw * 0.06, sh * 0.1)), ww = Math.min(sw * P(0.74, 0.9), sh * 1.4);
    return dark + `<div style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:${ww}px;white-space:normal;border-radius:${f * 0.3}px;overflow:hidden;background:#13233a;border:${Math.max(3, f * 0.08)}px solid ${RED};box-shadow:0 14px 40px rgba(0,0,0,.5)">
      <div style="background:${RED};padding:${f * 0.25}px ${f * 0.5}px">${tx(lbl, f, '#fff', 800)}</div>
      <div style="display:flex;align-items:center;gap:${f * 0.6}px;padding:${f * 0.6}px ${f * 0.6}px">${cog(f * 2.2, RED)}<div style="flex:1"><div style="height:${f * 0.5}px;border-radius:${f}px;background:#2c4462;overflow:hidden"><div class="run" style="height:100%;width:62%;background:${RED}"></div></div>${tx('Running', OT, '#ff9090', 700, `margin-top:${f * 0.3}px`)}</div></div></div>`; };
  // the planned copy: a document and (key cp, move cx) its copy sliding away
  const scrCopy = (sw, sh) => { const w = Math.min(sw * 0.2, sh * 0.3); return dark + tagAt('Planned attack') +
    `<div style="position:absolute;left:0;right:0;top:18%;bottom:0;display:flex;align-items:center;padding-left:${sw * 0.12}px">${docIcon(w, 'Staff records', OT)}
      <div data-k="cp" data-tx="cx" data-px="${sw * 0.42}" style="position:absolute;left:${sw * 0.12}px">${docIcon(w, 'Copy', OT, '#ff9090')}</div></div>`; };
  const scrCopied = (sw, sh) => { const w = Math.min(sw * 0.24, sh * 0.34); return `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#2a1a24,#120c14)"></div>` + tagAt('Planned attack') +
    `<div style="position:absolute;left:0;right:0;top:16%;bottom:0;display:flex;align-items:center;justify-content:center">${docIcon(w, 'Staff records', OT)}</div>
     <div style="position:absolute;left:50%;top:52%;transform:translate(-50%,-50%) rotate(-10deg);border:${OT * 0.16}px solid ${RED};border-radius:${OT * 0.3}px;padding:${OT * 0.1}px ${OT * 0.6}px;background:rgba(18,12,20,.7)">${tx('COPIED', OT * 1.5, '#ff8080', 800, 'letter-spacing:.08em')}</div>`; };
  const scrUnopened = (sw, sh) => { const w = Math.min(sw * 0.22, sh * 0.32); return dark +
    `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${OT * 0.6}px"><div style="opacity:.55">${progIcon(w, 'Program', OT, SEC)}</div>${chipH('Not installed', MINT, '#fff')}</div>`; };

  // ------------------------------------------------------------ papers
  function paperHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.07, f = OT * 1.1, lh = Math.max(OT * 0.7, H * 0.05);
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${o.bg || DOC};border-radius:${Math.min(W, H) * 0.02}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column">
      <div style="display:flex;align-items:center;gap:${f * 0.5}px;border-bottom:${Math.max(3, f * 0.08)}px solid ${NAVY};padding-bottom:${p * 0.3}px">${o.seal ? `<div style="flex:none;width:${f * 1.3}px;height:${f * 1.3}px;border-radius:50%;border:${f * 0.13}px solid ${NAVY};box-sizing:border-box;display:grid;place-items:center"><div style="width:40%;height:40%;border-radius:50%;background:${MONEY}"></div></div>` : ''}${tx(o.head, f, NAVY, 800)}</div>
      ${o.tag ? `<div style="margin-top:${p * 0.4}px">${chipH(o.tag, MONEY)}</div>` : ''}
      ${o.big ? `<div style="margin-top:${p * 0.5}px;padding:${OT * 0.3}px ${OT * 0.5}px;border-left:${OT * 0.22}px solid ${o.bigCol || NAVY};background:rgba(0,0,0,.04)">${tx(o.big, OT * (o.bigSize || 1.7), o.bigCol || NAVY, 800)}</div>` : ''}
      <div style="flex:1;overflow:hidden;margin-top:${p * 0.6}px">${bars(30, lh)}</div></div>`;
  }
  const PAPB = P([62, 70], [86, 60]);
  const paper = (o, b = PAPB, xy = OXY) => { const [W, H] = BX(...b); return put(paperHtml(W, H, o), xy); };

  // ------------------------------------------------------------ people: cast pictures only
  function personIt(n, xy, box, talk) {
    const [W, H] = BX(...box);
    const img = (s, op) => `<img src="${K.art}cast/p${n}_${s}.png" style="position:absolute;left:0;bottom:0;width:100%;height:94%;object-fit:contain;object-position:50% 100%;opacity:${op}">`;
    const it = put(`<div style="position:relative;width:${W}px;height:${H}px;border-radius:${Math.min(W, H) * 0.07}px;background:linear-gradient(180deg,#22385a,#16243a);overflow:hidden">${img('a', 1)}${talk ? img('b', 0) : ''}</div>`, xy);
    if (talk) { const [a, b] = it.node.querySelectorAll('img'); it.fn = t => { let open = false; if (t >= talk[0] && t < talk[1]) { const x = (t - talk[0]) * 6.5; open = (x % 1) < 0.5 && Math.sin(x * 1.7) > -0.6; } a.style.opacity = open ? 0 : 1; b.style.opacity = open ? 1 : 0; }; }
    return it;
  }
  // the employee (p6) facing the HR manager (p8): laptop side by side, phone on a diagonal
  const pair = (t6, t8) => [personIt(6, P([28, 42], [38, 24]), P([42, 70], [76, 32]), t6), personIt(8, P([72, 42], [62, 57]), P([42, 70], [76, 32]), t8)];
  const solo = (n, talk) => personIt(n, OXY, P([56, 70], [92, 60]), talk);

  // ------------------------------------------------------------ the desk telephone: base + handset that lifts, cord running down
  function deskPhone(b = P([64, 66], [94, 44]), xy = P([50, 46], [50, 46])) {
    const [W, H] = BX(...b, 1.25);
    const keys = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.push(`<rect x="${74 + c * 19}" y="${84 + r * 14}" width="14" height="9" rx="2.5" fill="#d9e1ea"/>`);
    const base = put(`<svg width="${W}" height="${H}" viewBox="0 0 200 160" style="overflow:visible">
      <path d="M14 136 c-14 6 10 12 -4 18 c-14 6 10 12 -4 18" fill="none" stroke="#4a6385" stroke-width="3.5"/>
      <path d="M40 62 H160 Q172 62 175 74 L192 140 Q194 152 182 152 H18 Q6 152 8 140 L25 74 Q28 62 40 62Z" fill="${OBJ}" stroke="#3a5373" stroke-width="2.5"/>
      <rect x="28" y="50" width="36" height="16" rx="5" fill="#1b2a40"/><rect x="136" y="50" width="36" height="16" rx="5" fill="#1b2a40"/>${keys.join('')}</svg>`, xy);
    const [u, v] = UV(...xy);
    const hs = el(`<svg width="${W * 0.92}" height="${W * 0.92 * 0.28}" viewBox="0 0 200 56"><path d="M8 28 Q8 6 30 6 H170 Q192 6 192 28 V36 Q192 50 178 50 H150 Q138 50 138 38 V32 H62 V38 Q62 50 50 50 H22 Q8 50 8 36Z" fill="#33507a" stroke="#c9d5e3" stroke-width="2.4"/></svg>`,
      { u, v: v + (80 - 44) / 160 * H / U, z: ++zc });
    return { base, hs, H, list: [base, hs] };
  }
  const lift = (ph, t, k = P(0.3, 0.38)) => to(ph.hs, t, 0.6, { dv: ph.H * k / U, r: 9 });

  // =====================================================================  THE NUMBER  open1-open5
  // open1: the note on the bar table (dimmed close crop) with the big amount; open2: the camera pulls back to the two men (sc06)
  bg(0, 'note6', 0.5, 0.5);
  const n0 = note({ sub: 'Promised' }, P([62, 52], [88, 46]), P([50, 40], [50, 42]), { s1: 0 });
  shot(S('open1') - 0.5, [n0]);
  to(n0, F('open1', 0.6), 0.4, { s1: 1 });
  main(S('open2') - 0.1, E('open2'), '06', [{ zm: 1.12, fx: 0.47, fy: 0.62 }, { zm: 1, fx: 0.25, fy: 0.5 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.05, fx: 0.27, fy: 0.45 }]);
  const cEmp = cap('Promised to one employee', MONEY);
  shot(S('open2') - 0.1, [cEmp]);
  bg(S('open3') - 0.3, 'win2');
  const m0 = mon(scrProgDoc('Harmful program'), { pg: 0 });
  const cComp = cap("On the company's computers", RED);
  shot(S('open3') - 0.1, [m0]); to(m0, S('open3') + 0.9, 0.4, { pg: 1 }); add(F('open3', 0.3), cComp);
  // open4-open5: he tells a colleague (sc02)
  main(S('open4') - 0.4, E('open5') + 0.3, '02', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.45 }], [{ zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1, fx: 0.72, fy: 0.45 }]);
  const cRep = cap('He reported it', MINT), cTrue = cap('A true story', MONEY);
  shot(S('open4') - 0.1, [cRep]);
  swap(S('open5'), cRep, cTrue);

  // =====================================================================  A VISITOR IN NEVADA  place1-meet4
  const [RW, RH] = BX(...P([82, 72], [100, 94]));
  const road = put(`<div style="position:relative;width:${RW}px;height:${RH}px;border-radius:${RH * 0.04}px;overflow:hidden;background:linear-gradient(180deg,#1b3150,#30486a 60%,#4a5b6e)">
    <svg style="position:absolute;left:0;bottom:0" width="${RW}" height="${RH * 0.34}" viewBox="0 0 100 34" preserveAspectRatio="none"><path d="M0 34 L42 0 H58 L100 34Z" fill="#2a2f38"/><path d="M50 2 V34" stroke="${MONEY}" stroke-width="1" stroke-dasharray="3 3"/><path d="M0 34 L0 18 L42 0Z" fill="#8a7a5c"/><path d="M100 34 L100 18 L58 0Z" fill="#8a7a5c"/></svg>
    <div style="position:absolute;left:${P(46, 49)}%;bottom:${RH * 0.2}px;width:${RW * 0.03}px;height:${RH * P(0.45, 0.6)}px;background:#7d8a99"></div>
    <div style="position:absolute;left:${P(53, 51)}%;bottom:${RH * 0.2}px;width:${RW * 0.03}px;height:${RH * P(0.45, 0.6)}px;background:#7d8a99"></div>
    <div style="position:absolute;left:50%;top:${RH * P(0.1, 0.12)}px;transform:translateX(-50%);width:${RW * P(0.62, 0.84)}px;padding:${OT * 0.5}px 0;border-radius:${OT * 0.3}px;background:${SAGE};border:${OT * 0.12}px solid ${IVORY};text-align:center">${tx('Nevada, USA', Math.min(OT * 2, RW * P(0.62, 0.84) / 7.8), IVORY, 800)}</div></div>`, P([50, 42], [50, 53]));
  const cJul = cap('July 2020', MONEY);
  bg(S('place1') - 0.4, 'win1');
  shot(S('place1') - 0.2, [road, cJul]);
  const m1 = mon(scrDoc());
  const cData = cap('Company data, on its network');
  bg(S('place2') - 0.3, 'win2');
  shot(S('place2') - 0.1, [m1, cData]);
  bg(S('place3') - 0.1, 'shelf2');
  const gov = paper({ head: 'US Department of Justice', seal: true, big: 'A company in Nevada', bigSize: 1.5 });
  const cNot = cap('Company not named', MONEY);
  shot(S('place3') + 0.2, [gov]);
  fadeIn(gov, S('place3') + 0.2, 0.5, { shift: [2.5, 0] }); add(F('place3', 0.4), cNot);
  // the travel bag with a passport, later a car key
  const [BGW, BGH] = BX(...P([58, 68], [90, 58]));
  const bagHtml = (key) => `<div style="position:relative;width:${BGW}px;height:${BGH}px">
    <svg style="position:absolute;left:0;bottom:0" width="${BGW}" height="${BGH * 0.82}" viewBox="0 0 200 130" preserveAspectRatio="xMidYMax meet">
      <path d="M62 40 Q62 6 100 6 Q138 6 138 40" fill="none" stroke="#6b5132" stroke-width="9" stroke-linecap="round"/>
      <rect x="10" y="36" width="180" height="88" rx="30" fill="${TAN}"/><rect x="10" y="36" width="180" height="88" rx="30" fill="none" stroke="#8a6a45" stroke-width="3"/>
      <path d="M28 54 H172" stroke="#6b5132" stroke-width="3" stroke-dasharray="5 4"/><rect x="52" y="36" width="12" height="88" fill="#8a6a45"/><rect x="136" y="36" width="12" height="88" fill="#8a6a45"/></svg>
    <div style="position:absolute;left:${BGW * P(0.08, 0.04)}px;top:${BGH * 0.02}px;width:${BGW * P(0.3, 0.5)}px;transform:rotate(-8deg);background:#6e2630;border-radius:${OT * 0.3}px;padding:${OT * 0.5}px ${OT * 0.4}px;box-shadow:0 12px 30px rgba(0,0,0,.5);text-align:center">
      <div style="width:${OT * 1.4}px;height:${OT * 1.4}px;margin:0 auto ${OT * 0.3}px;border-radius:50%;border:${OT * 0.1}px solid ${MONEY}"></div>${tx('Passport', OT, MONEY, 800)}${tx('Russia', OT * 1.2, IVORY, 800)}</div>
    ${key ? `<div data-k="key" style="position:absolute;right:${BGW * 0.02}px;top:${BGH * P(0.12, 0.08)}px;transform:rotate(18deg)"><svg width="${BGW * P(0.26, 0.34)}" height="${BGW * P(0.13, 0.17)}" viewBox="0 0 100 50"><rect x="2" y="6" width="40" height="38" rx="12" fill="#1d232d" stroke="#4a5162" stroke-width="2"/><circle cx="22" cy="25" r="6" fill="${RED}"/><path d="M42 20 H92 V30 H84 V36 H76 V30 H42Z" fill="#c9d5e3"/></svg></div>` : ''}</div>`;
  const bag = mk(bagHtml(false), OXY), bagK = mk(bagHtml(true), OXY, { key: 0 });
  const cTour = cap('A tourist from Russia');
  bg(S('meet1') - 0.3, 'bar5');
  shot(S('meet1') - 0.1, [bag, cTour]);
  const cRu = cap('Russia', MONEY), cNY = cap('New York', MONEY), cCA = cap('California', MONEY);
  swap(S('meet2'), cTour, cRu); swap(F('meet2', 0.45), cRu, cNY); swap(F('meet2', 0.78), cNY, cCA);
  [0.45, 0.78].forEach(k => { to(bag, F('meet2', k), 0.25, { du: -0.15 }); to(bag, F('meet2', k) + 0.25, 0.3, { du: 0 }); });
  bg(S('meet2') - 0.3, 'win1');
  const cAug = cap('Nevada · August 2020', MONEY), cAgain = cap('Again and again');
  bg(S('meet3') - 0.3, 'plant5');
  shot(S('meet3') - 0.1, [bagK, cAug]); to(bagK, S('meet3') + 0.6, 0.4, { key: 1 });
  swap(F('meet3', 0.55), cAug, cAgain);
  // meet4: THE MEETINGS are the two men at the bar table (sc05), held into offer1 while he says what he wants
  const tM = S('meet4') - 0.4, tM2 = F('offer1', 0.42);
  main(tM, tM2, '05', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1.1, fx: 0.52, fy: 0.42 }, { zm: 1, fx: 0.74, fy: 0.42 }]);
  const cMeet = cap('He met the employee many times'), cWant = cap('He wanted a harmful program put in', RED);
  shot(tM + 0.1, [cMeet]);
  swap(S('offer1') - 0.1, cMeet, cWant);

  // =====================================================================  THE OFFER  offer1-offer6
  const m2 = mon(scrMal('Malware'));
  const cProg = cap('A harmful program', RED);
  bg(tM2 - 0.2, 'bar5');
  shot(tM2, [m2, cProg]);
  const [WW, WH] = BX(...P([80, 66], [94, 52]));
  const malWin = put(`<div style="position:relative;width:${WW}px;height:${WH}px;border-radius:${WH * 0.04}px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.5)">${scrMal('Harmful software')(WW, WH)}</div>`, OXY);
  const cHs = cap('Made to do damage', RED), cOwner = cap('Or what the owner does not want', RED);
  bg(S('offer2') - 0.3, 'cab4');
  shot(S('offer2') - 0.1, [malWin, cHs]); swap(F('offer2', 0.5), cHs, cOwner);
  // offer3 in two beats: the document slides out of the company screen into a red frame, then the demand
  const [LKW, LKH] = BX(...P([90, 68], [92, 64]));
  const leakHtml = () => { const port = K.portrait, pw = port ? LKW : LKW * 0.5, ph = port ? LKH * 0.46 : LKH, fw = port ? LKW * 0.7 : LKW * 0.36, fh = port ? LKH * 0.4 : LKH * 0.74;
    const w = Math.min(pw * 0.26, ph * 0.4), mv = port ? LKH * 0.56 : LKW * 0.56;
    return `<div style="position:relative;width:${LKW}px;height:${LKH}px">
      <div style="position:absolute;left:0;top:0;width:${pw}px;height:${ph}px;border-radius:${OT * 0.4}px;background:linear-gradient(160deg,#1d3556,#0f1c30);border:${P(10, 12)}px solid #2b3c55;box-sizing:border-box">
        <div style="position:absolute;left:4%;top:5%">${chipH('Planned attack', MONEY)}</div>
        <div style="position:absolute;left:50%;top:${port ? 58 : 55}%;transform:translate(-50%,-50%);opacity:.35">${docIcon(w, '', OT)}</div>
        ${port ? '' : `<div style="position:absolute;right:4%;bottom:5%">${tx('Company computer', OT, SEC, 700)}</div>`}</div>
      <div style="position:absolute;${port ? `left:${(LKW - fw) / 2}px;bottom:0` : `right:0;top:${(LKH - fh) / 2}px`};width:${fw}px;height:${fh}px;border:${OT * 0.16}px solid ${RED};border-radius:${OT * 0.4}px;box-sizing:border-box;background:rgba(226,100,100,.08)">
        <div style="position:absolute;left:0;right:0;bottom:4%;text-align:center">${tx('Copied out', OT, '#ff9090', 800)}</div></div>
      <div style="position:absolute;left:${pw / 2 - w / 2}px;top:${(port ? ph * 0.58 : ph * 0.55) - w * 0.625}px">
        <div ${port ? `data-ty="cx" data-py="${mv}"` : `data-tx="cx" data-px="${mv}"`}>${docIcon(w, '', OT)}</div></div></div>`; };
  const leak = mk(leakHtml(), OXY, { cx: 0 });
  const cCopy = cap('They copy the data', RED);
  bg(S('offer3') - 0.3, 'win3');
  shot(S('offer3') - 0.1, [leak, cCopy]);
  to(leak, S('offer3') + 0.6, 1.3, { cx: 1 });
  const demand = () => mon((sw, sh) => `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#3a1218,#14080b)"></div>${tagAt('Planned attack')}
    <div style="position:absolute;left:6%;right:6%;top:60%;transform:translateY(-50%);text-align:center">${tx('Pay or we leak', Math.min(sw * 0.13, sh * 0.2), '#ff7a7a', 800)}${tx('your data', OT * 1.2, TXT, 700)}</div>`, {}, MONB, OXY, '#1b2533');
  const ran = demand();
  const cPay = cap('Pay, or it goes public', RED);
  shot(F('offer3', 0.5), [ran, cPay]);
  // offer4: THE OFFER is the note slid across the bar table (sc06); the amount sits between the two men, never over a face
  main(S('offer4') - 0.4, E('offer4') + 0.3, '06', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.25, fy: 0.45 }], [{ zm: 1.08, fx: 0.5, fy: 0.55 }, { zm: 1.05, fx: 0.28, fy: 0.45 }]);
  const n1 = note({ sub: 'Promised', cond: 'Paid after the program is in' }, P([28, 46], [88, 30]), P([50, 48], [50, 63]), { s2: 0 });
  const cHis = cap('His promise', MONEY);
  shot(S('offer4') - 0.1, [cHis]); add(S('offer4') + 0.6, n1); to(n1, F('offer4', 0.45), 0.4, { s2: 1 });
  bg(S('offer5') - 0.3, 'note6');
  const [LW, LH] = BX(...P([60, 64], [90, 50]));
  const wal = put(`<div style="width:${LW}px;height:${LH}px;border-radius:${LH * 0.05}px;background:${OBJ};box-shadow:0 18px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${OT * 0.5}px">
    ${tx('Digital wallet', OT, SEC, 700)}<div style="width:${Math.min(LW, LH) * 0.42}px;height:${Math.min(LW, LH) * 0.42}px;border-radius:50%;background:${MONEY};display:grid;place-items:center">${tx('₿', Math.min(LW, LH) * 0.28, INK, 800)}</div>${tx('Bitcoin', OT * 1.8, TXT, 800)}</div>`, OXY);
  const cDig = cap('Digital money', MONEY);
  shot(S('offer5') - 0.1, [wal, cDig]);
  // the spare phone, slid in by the stranger's hand; airplane mode switches on
  // the screen is one big airplane-mode switch (macro: the switch is wider than 25% of the frame)
  const spareScr = (sw, sh) => `<div style="position:absolute;inset:0;background:linear-gradient(170deg,#1f3a60,#0f1c30)"></div>
    <div style="position:absolute;left:0;right:0;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:${sw * 0.06}px">
      <div style="display:flex;align-items:center;gap:${sw * 0.04}px"><div style="position:relative;width:${sw * 0.2}px;height:${sw * 0.2}px"><div data-k="off" style="position:absolute;inset:0">${plane(sw * 0.2, '#7d90a8')}</div><div data-k="ap" style="position:absolute;inset:0">${plane(sw * 0.2, MONEY)}</div></div></div>
      <div style="width:${sw * 0.94}px;text-align:center">${tx('Airplane mode', Math.max(OT, sw * 0.12), TXT, 800)}</div>
      <div style="position:relative;width:${sw * 0.86}px;height:${sw * 0.42}px;border-radius:${sw}px;background:#4a5f7c;box-shadow:inset 0 0 0 ${sw * 0.012}px #6d84a3"><div data-k="ap" style="position:absolute;inset:0;border-radius:${sw}px;background:${MONEY}"></div>
        <div data-tx="kx" data-px="${sw * 0.44}" style="position:absolute;left:${sw * 0.03}px;top:${sw * 0.03}px;width:${sw * 0.36}px;height:${sw * 0.36}px;border-radius:50%;background:#fff;box-shadow:0 4px 12px rgba(0,0,0,.4)"></div></div>
      <div style="position:relative;width:${sw * 0.86}px;height:${OT * 1.3}px"><div data-k="off" style="position:absolute;inset:0;text-align:center">${tx('Off', OT * 1.1, SEC, 800)}</div><div data-k="ap" style="position:absolute;inset:0;text-align:center">${tx('On', OT * 1.1, MONEY, 800)}</div></div></div>`;
  const spareHtml = (SW, SH) => { const pad = SW * 0.055, sw = SW - 2 * pad, sh = SH - 2 * pad;
    return `<div style="position:relative;width:${SW}px;height:${SH}px;background:#2a3446;border-radius:${SW * 0.15}px;padding:${pad}px;box-sizing:border-box;box-shadow:0 ${SH * 0.03}px ${SH * 0.08}px rgba(0,0,0,.55),inset 0 0 0 ${Math.max(2, SW * 0.01)}px #48556b">
      <div style="position:relative;width:${sw}px;height:${sh}px;border-radius:${SW * 0.09}px;overflow:hidden;white-space:normal">${spareScr(sw, sh)}</div></div>`; };
  // laptop: macro crop (the phone runs off the top and bottom), captions beside it; phone frame: the whole phone
  const SPXY = P([33, 50], [50, 43]);
  const [SW, SH] = P([Math.round(VW * U * 0.4), Math.round(VW * U * 0.8)], BX(76, 62, 0.5));
  const spare = (on, b = [SW, SH], xy = SPXY) => mk(spareHtml(...b), xy, on ? { ap: 1, off: 0, kx: 1 } : { ap: 0, off: 1, kx: 0 });
  const SCXY = P([75, 50], [50, 84]), SCW = P(46, 94);
  const scap = (s, c) => cap(s, c, { xy: SCXY, w: SCW });
  const handW = P(120, 170), topY = P(6, SPXY[1] - SH / (VH * U) * 50);           // where the fingers hold the phone (% of frame)
  const handTop = (W) => put(handV(W), [SPXY[0], topY + 7 - W * 160 / 60 / (VH * U) * 50]);
  // offer6: the visitor slides the phone across the table (sc01); its screen comes up as a close-up card in the window area, between the faces
  const p01 = main(S('offer6') - 0.4, F('offer6', 0.36), '01', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.74, fy: 0.42 }], [{ zm: 1.04, fx: 0.5, fy: 0.48 }, { zm: 1, fx: 0.5, fy: 0.5 }]);
  const spB = P(BX(40, 78, 0.5), BX(76, 62, 0.5)), sp1 = spare(0, spB, P([49, 42], [50, 40]));
  const cSpare = cap('A spare phone'), cAir = cap('Keep it in airplane mode', MONEY), cUntil = cap('Until he paid', MONEY);
  shot(S('offer6') - 0.2, [cSpare]);
  add(F('offer6', 0.36), sp1); to(sp1, F('offer6', 0.36) + 0.4, 0.35, { ap: 1, off: 0, kx: 1 });
  swap(F('offer6', 0.36), cSpare, cAir); swap(F('offer6', 0.78), cAir, cUntil);
  // YOUR TURN: the card goes, slow push onto the worried employee
  drop(S('turn') - 0.3, sp1); drop(S('turn') - 0.1, cUntil);
  move(p01, S('turn') - 0.3, dur('turn') + 0.6, P({ zm: 1.7, fx: 0.27, fy: 0.36 }, { zm: 1.15, fx: 0.25, fy: 0.4 }));

  // =====================================================================  THE REPORT  act1-flee3
  // act1: he tells a colleague (sc02), act2: the camera moves onto the office telephone in the same picture
  const p02a = main(S('act1') - 0.4, E('act1'), '02', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1.08, fx: 0.42, fy: 0.45 }, { zm: 1, fx: 0.3, fy: 0.45 }]);
  const cTold = cap('He told the company', MINT);
  shot(S('act1') - 0.1, [cTold]);
  move(p02a, S('act2') - 0.2, 1.6, P({ zm: 1.2, fx: 0.52, fy: 0.62 }, { zm: 1, fx: 0.54, fy: 0.75 }));
  drift(p02a, S('act2') + 1.4, dur('act2'), P({ zm: 1.28, fx: 0.52, fy: 0.64 }, { zm: 1.1, fx: 0.54, fy: 0.75 }));
  const cFBI = cap('The company called the FBI', MINT);
  shot(S('act2') - 0.1, [cFBI]);
  bg(S('act3') - 0.3, 'win2');
  const m5 = mon(scrDoc('Safe'), { ch: 0 });
  const cStop = cap('The plan was stopped', MINT), cDmg = cap('Before any damage', MINT);
  shot(S('act3') - 0.1, [m5, cStop]); to(m5, S('act3') + 0.6, 0.3, { ch: 1 });
  swap(S('act4'), cStop, cDmg);
  const bagF = mk(bagHtml(true), OXY, { key: 1 });
  const cTouch = cap('The FBI got in touch'), cFled = cap('He fled', RED);
  bg(S('flee1') - 0.3, 'bar5');
  shot(S('flee1') - 0.1, [bagF, cTouch]);
  to(bagF, F('flee1', 0.5), 0.5, { key: 0 }); swap(F('flee1', 0.55), cTouch, cFled);
  // flee2/flee3: a flat route line from Reno to Los Angeles; a dot drives along it and stops at a red bar
  const [RTW, RTH] = BX(...P([88, 56], [92, 62]));
  const routeHtml = () => { const port = K.portrait, lw = P(22, 22), dot = P(56, 66), ls = P(OT * 1.8, OT * 1.3);
    const lab = (s, sub, al = 'left') => `<div style="text-align:${al}">${tx(s, ls, TXT, 800)}${tx(sub, OT, SEC, 700)}</div>`;
    const dotH = `width:${dot}px;height:${dot}px;border-radius:50%;background:${TXT};box-shadow:0 0 0 ${dot * 0.18}px rgba(245,247,250,.25)`;
    let h;
    if (port) { const x0 = RTW * 0.16, y0 = RTH * 0.1, L = RTH * 0.56;
      h = `<div style="position:absolute;left:${x0 - lw / 2}px;top:${y0}px;width:${lw}px;height:${L}px;border-radius:${lw}px;background:#3b5573"></div>
        <div style="position:absolute;left:${x0 + dot}px;top:${y0 - ls * 0.6}px">${lab('Reno', 'Nevada')}</div>
        <div style="position:absolute;left:${x0 + dot}px;top:${y0 + L - ls * 0.6}px">${lab('Los Angeles', 'California')}</div>
        <div data-k="bar" style="position:absolute;left:${x0 - dot * 0.9}px;top:${y0 + L + dot * 0.75}px;width:${dot * 1.8}px;height:${lw}px;border-radius:6px;background:${RED}"></div>
        <div data-k="bar" style="position:absolute;left:${x0 - dot * 0.5}px;top:${y0 + L + dot * 1.5}px">${tx('Arrested', OT * 1.5, '#ff8080', 800)}</div>
        <div data-ty="d" data-py="${L}" style="position:absolute;left:${x0 - dot / 2}px;top:${y0 - dot / 2}px;${dotH}"></div>`;
    } else { const L = RTW * 0.68, x0 = (RTW - L) / 2, y = RTH * 0.56;
      h = `<div style="position:absolute;left:${x0}px;top:${y - lw / 2}px;width:${L}px;height:${lw}px;border-radius:${lw}px;background:#3b5573"></div>
        <div style="position:absolute;left:${x0 - dot / 2}px;top:${y - OT * 4.4}px">${lab('Reno', 'Nevada')}</div>
        <div style="position:absolute;right:${x0 - dot / 2}px;top:${y - OT * 4.4}px">${lab('Los Angeles', 'California', 'right')}</div>
        <div data-k="bar" style="position:absolute;left:${x0 + L + dot * 0.8}px;top:${y - dot * 1.2}px;width:${lw}px;height:${dot * 2.4}px;border-radius:6px;background:${RED}"></div>
        <div data-k="bar" style="position:absolute;right:${x0 - dot / 2}px;top:${y + dot * 1.0}px">${tx('Arrested', OT * 1.6, '#ff8080', 800)}</div>
        <div data-tx="d" data-px="${L}" style="position:absolute;left:${x0 - dot / 2}px;top:${y - dot / 2}px;${dotH}"></div>`; }
    return `<div style="position:relative;width:${RTW}px;height:${RTH}px;border-radius:${OT * 0.5}px;background:#14223a;box-shadow:0 18px 50px rgba(0,0,0,.5),inset 0 0 0 3px #2b4262">${h}</div>`; };
  const rt = mk(routeHtml(), OXY, { d: 0, bar: 0 });
  const cNight = cap('Overnight, by car', MONEY);
  bg(S('flee2') - 0.3, 'win1');
  shot(S('flee2') - 0.1, [rt, cNight]); to(rt, S('flee2') + 0.3, F('flee2', 0.5) - S('flee2') - 0.3, { d: 1 }, 'linear');
  // the flight search: the flight is never booked
  const [FLW, FLH] = BX(...P([72, 68], [92, 56]));
  const fl = mk(`<div style="position:relative;width:${FLW}px;height:${FLH}px;background:${DOC};border-radius:${FLH * 0.04}px;overflow:hidden;white-space:normal;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column">
    <div style="height:${OT * 2.1}px;background:${OBJ};display:flex;align-items:center;gap:${OT * 0.5}px;padding:0 ${OT * 0.7}px">${plane(OT * 1.2, MONEY)}${tx('Flight search', OT, TXT, 800)}</div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:space-evenly;padding:0 ${OT * 0.8}px">
      <div style="background:#fff;border:${Math.max(3, OT * 0.08)}px solid #9fb0c4;border-radius:${OT * 0.3}px;padding:${OT * 0.4}px ${OT * 0.6}px">${tx('From', OT, '#6b7a8f', 700)}${tx('Los Angeles', OT * 1.4, INK, 800)}</div>
      <div style="display:flex;align-items:center;gap:${OT * 0.6}px;background:#fff;border-radius:${OT * 0.3}px;padding:${OT * 0.5}px ${OT * 0.6}px">${plane(OT * 1.5, NAVY)}<div style="flex:1">${bars(2, OT * 0.9, '#c3cfdd')}</div>
        <div style="background:#b8c3d1;border-radius:${OT * 0.3}px;padding:${OT * 0.25}px ${OT * 0.7}px">${tx('Book', OT, '#55657a', 800)}</div></div></div></div>`, OXY);
  const cTick = cap('He asked someone to buy a ticket');
  shot(F('flee2', 0.56), [fl, cTick]);
  const cArr = cap('Arrested in Los Angeles', RED), cDate = cap('22 August 2020', MONEY);
  shot(S('flee3') - 0.1, [rt, cArr]); to(rt, S('flee3') + 0.5, 0.3, { bar: 1 }); swap(F('flee3', 0.62), cArr, cDate);

  // =====================================================================  HOW IT ENDED  end1-end4
  // end1/end2: one legal document that changes from "Charged" to "Pleaded guilty", with a bold red stamp
  const [LGW, LGH] = BX(...PAPB);
  const legal = mk(`<div style="position:relative">${paperHtml(LGW, LGH, { head: 'Court record', seal: true, big: '<div style="display:grid"><div data-k="k1" style="grid-area:1/1">Charged</div><div data-k="k2" style="grid-area:1/1">Pleaded guilty</div></div>', bigSize: P(2.1, 1.6) })}
    <div data-k="st1" style="position:absolute;right:${LGW * 0.06}px;bottom:${LGH * 0.1}px;transform:rotate(-10deg);border:${OT * 0.2}px solid ${RED};border-radius:${OT * 0.3}px;padding:${OT * 0.1}px ${OT * 0.6}px;background:rgba(247,241,225,.85)">${tx('CHARGED', P(OT * 1.8, OT * 1.25), '#c62f2f', 800, 'letter-spacing:.08em')}</div>
    <div data-k="st2" style="position:absolute;right:${LGW * 0.06}px;bottom:${LGH * 0.1}px;transform:rotate(-10deg);border:${OT * 0.2}px solid ${RED};border-radius:${OT * 0.3}px;padding:${OT * 0.1}px ${OT * 0.6}px;background:rgba(247,241,225,.85)">${tx('GUILTY', P(OT * 1.8, OT * 1.25), '#c62f2f', 800, 'letter-spacing:.08em')}</div></div>`, OXY, { k1: 1, k2: 0, st1: 0, st2: 0 });
  const cSep = cap('4 September 2020', MONEY), cGJ = cap('Charged by a grand jury'), cGJ2 = cap('A group of citizens');
  bg(S('end1') - 0.3, 'shelf2');
  shot(S('end1') - 0.1, [legal, cSep]); swap(F('end1', 0.4), cSep, cGJ2); swap(F('end1', 0.75), cGJ2, cGJ);
  set(legal, F('end1', 0.8), { st1: 1 });  const cMar = cap('March 2021', MONEY);
  swap(S('end2') - 0.1, cGJ, cMar);
  to(legal, S('end2'), 0.3, { k1: 0, st1: 0 }); to(legal, S('end2') + 0.3, 0.3, { k2: 1 }); set(legal, S('end2') + 0.9, { st2: 1 });
  // end3: the report to the manager, telephone on the table (sc04); end4: the colleague and her telephone (sc02)
  main(S('end3') - 0.4, E('end3') + 0.3, '04', [{ zm: 1.12, fx: 0.55, fy: 0.62 }, { zm: 1, fx: 0.68, fy: 0.55 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.77, fy: 0.45 }]);
  const cQuick = cap('Quick action stopped the plan', MINT);
  shot(S('end3') - 0.1, [cQuick]);
  main(S('end4') - 0.4, E('end4') + 0.3, '02', [{ zm: 1.25, fx: 0.5, fy: 0.55 }, { zm: 1, fx: 0.66, fy: 0.55 }], [{ zm: 1.1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.75, fy: 0.45 }]);
  const cPol = cap('Companies: tell the police', MINT);
  shot(S('end4') - 0.1, [cPol]);

  // =====================================================================  THE TRICK  trick1-trick4
  // trick1: the way in was a person: the note slid to the employee (sc06), the camera settles on him
  main(S('trick1') - 0.4, E('trick1') + 0.3, '06', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.26, fy: 0.45 }], [{ zm: 1.8, fx: 0.3, fy: 0.55 }, { zm: 1.1, fx: 0.27, fy: 0.42 }]);
  const cPerson = cap('The target was the person', MONEY);
  shot(S('trick1') - 0.1, [cPerson]);
  bg(S('trick2') - 0.3, 'shelf2');
  const m6 = mon(scrDoc('Access allowed', '#2f7f68'), { ch: 0 });
  const cAllowed = cap('Already allowed in', MINT);
  shot(S('trick2') - 0.1, [m6, cAllowed]); to(m6, S('trick2') + 0.7, 0.3, { ch: 1 });
  // trick3: push onto the note and the uneasy employee (sc06)
  main(S('trick3') - 0.4, E('trick3') + 0.3, '06', [{ zm: 1.55, fx: 0.33, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.5 }], [{ zm: 1.75, fx: 0.32, fy: 0.52 }, { zm: 1.15, fx: 0.3, fy: 0.45 }]);
  const cMis = cap('Paid to misuse that access', RED);
  shot(S('trick3') - 0.1, [cMis]);
  main(S('trick4') - 0.4, E('trick4') + 0.3, '02', [{ zm: 1.1, fx: 0.45, fy: 0.45 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.45 }]);
  const cHisRep = cap('His report stopped the plan', MINT);
  shot(S('trick4') - 0.1, [cHisRep]);

  // =====================================================================  ONE REPORT  back1-back7 (imagined)
  // back1-back2: imagine it is you at that bar table (sc06); the offer sits between the two men
  main(S('back1') - 0.4, E('back2'), '06', [{ zm: 1.15, fx: 0.4, fy: 0.45 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }]);
  const n3 = note({ amt: 'A lot of money', sub: 'Just install a program' }, P([28, 46], [88, 30]), P([50, 48], [50, 63]));
  const cIm = cap('Imagine: this is you', MONEY), cHardly = cap('A man you hardly know');
  shot(S('back1') - 0.1, [cIm]);
  swap(S('back2'), cIm, cHardly); add(F('back2', 0.3), n3);
  // back3: he refuses, hand raised (sc03)
  main(S('back3') - 0.4, E('back3') + 0.3, '03', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.45 }], [{ zm: 1.1, fx: 0.42, fy: 0.45 }, { zm: 1, fx: 0.34, fy: 0.45 }]);
  const cRefuse = cap('Refuse the offer', MINT), cNothing = cap('Install nothing', MINT);
  shot(S('back3') - 0.1, [cRefuse]); swap(F('back3', 0.5), cRefuse, cNothing);
  // back4-back7: he reports to his manager (sc04); the camera goes to the speaker, then the telephone
  const p04b = main(S('back4') - 0.4, E('back4'), '04', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.45 }], [{ zm: 1.08, fx: 0.48, fy: 0.45 }, { zm: 1, fx: 0.32, fy: 0.45 }]);
  const cSame = cap('Report it the same day', MINT);
  shot(S('back4') - 0.1, [cSame]);
  move(p04b, S('back5') - 0.3, 1.2, P({ zm: 1.55, fx: 0.3, fy: 0.42 }, { zm: 1, fx: 0.28, fy: 0.42 }));
  const cQ = cap('“A stranger offered me money”');
  shot(S('back5') - 0.15, [cQ]);
  move(p04b, S('back6') - 0.3, 1.2, P({ zm: 1.55, fx: 0.73, fy: 0.42 }, { zm: 1, fx: 0.74, fy: 0.42 }));
  const cThank = cap('“Thank you for telling us”', MINT);
  shot(S('back6') - 0.15, [cThank]);
  move(p04b, S('back7') - 0.3, 1.4, P({ zm: 1.25, fx: 0.55, fy: 0.62 }, { zm: 1, fx: 0.62, fy: 0.6 }));
  const cOne = cap('One report', MINT), cBefore = cap('Before any program is installed', MINT);
  shot(S('back7') - 0.1, [cOne]);
  swap(F('back7', 0.3), cOne, cBefore);

  // =====================================================================  THE IDEA BEHIND IT  idea1-idea14
  // idea1: the bar table again, wide and still (sc05); idea2: the insider = the employee at his office (sc02, close on him)
  main(S('idea1') - 0.5, E('idea1') + 0.3, '05', [{ zm: 1.2, fx: 0.5, fy: 0.45 }, { zm: 1, fx: 0.5, fy: 0.5 }], [{ zm: 1.05, fx: 0.5, fy: 0.48 }, { zm: 1, fx: 0.42, fy: 0.5 }]);
  const cIdea = cap('The idea behind it', MONEY, { size: CAP * 1.2 });
  shot(S('idea1') - 0.2, [cIdea]);
  main(S('idea2') - 0.3, E('idea2') + 0.3, '02', [{ zm: 1.5, fx: 0.28, fy: 0.45 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1.7, fx: 0.27, fy: 0.42 }, { zm: 1.1, fx: 0.28, fy: 0.42 }]);
  const cIns = cap('Insider', MONEY, { size: CAP * 1.5 }), cIns2 = cap("Allowed into the company's systems");
  shot(S('idea2') + 0.6, [cIns]); swap(F('idea2', 0.45), cIns, cIns2);
  main(S('idea3') - 0.4, E('idea3') + 0.3, '06', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.7, fy: 0.45 }], [{ zm: 1.08, fx: 0.5, fy: 0.55 }, { zm: 1, fx: 0.45, fy: 0.5 }]);
  const cPayIns = cap('Paying an insider to do harm', RED);
  shot(S('idea3') - 0.1, [cPayIns]);
  bg(S('idea4') - 0.3, 'cab4');
  const leak2 = mk(leakHtml(), OXY, { cx: 0 });
  const cRw = cap('Ransomware', RED, { size: CAP * P(1.4, 0.95) }), cRw2 = cap('Take the data, demand money', RED);
  shot(S('idea4') - 0.1, [leak2, cRw]); to(leak2, S('idea4') + 0.5, 1.2, { cx: 1 });
  const ran2 = demand();
  shot(F('idea4', 0.5), [ran2, cRw2]);
  // the complaint folders: one fixed number, never counted up
  const [CFW, CFH] = BX(...P([70, 64], [88, 38]));
  const folders = (() => { const n = 7, fw = CFW * 0.92, fh = CFH * 0.78, dx = CFW * 0.012, dy = CFH * 0.028;
    let s = ''; for (let i = 0; i < n; i++) s += `<div style="position:absolute;left:${(n - 1 - i) * dx}px;bottom:${(n - 1 - i) * dy}px;width:${fw}px;height:${fh}px;border-radius:${fh * 0.04}px;background:${['#c99538', '#d9a548', '#e9b85b'][i % 3]};box-shadow:0 -3px 0 rgba(0,0,0,.25)"><div style="position:absolute;left:8%;top:${-fh * 0.07}px;width:26%;height:${fh * 0.08}px;border-radius:${fh * 0.03}px ${fh * 0.03}px 0 0;background:inherit"></div></div>`;
    const front = `<div style="position:absolute;left:0;bottom:0;width:${fw}px;height:${fh}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${OT * 0.2}px">
      ${tx('3,156', P(VH * U * 0.15, VH * U * 0.12), INK, 800)}<div style="background:${IVORY};border-radius:${OT * 0.2}px;padding:${OT * 0.2}px ${OT * 0.5}px">${tx('Ransomware complaints', OT, INK, 800, 'white-space:normal;text-align:center')}</div></div>`;
    return `<div style="position:relative;width:${CFW}px;height:${CFH}px">${s}${front}</div>`; })();
  const fold = put(folders, P([50, 42], [50, 50]));
  const cFbi = cap('FBI · 2024', MONEY);
  bg(S('idea5') - 0.3, 'shelf2');
  shot(S('idea5') - 0.1, [fold, cFbi]);
  // idea6: through a person: the phone slid across the table (sc01)
  main(S('idea6') - 0.4, E('idea6') + 0.3, '01', [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.74, fy: 0.42 }], [{ zm: 1.12, fx: 0.5, fy: 0.55 }, { zm: 1, fx: 0.5, fy: 0.55 }]);
  const cThrough = cap('Through a person', MONEY);
  shot(S('idea6') - 0.1, [cThrough]);
  bg(S('idea7') - 0.4, 'note6', 0.5, 0.62);
  // idea7-idea12: one continuous close-up, never cards: the hand slides the note and the spare phone onto the desk together
  const tnB = P([46, 44], [88, 24]), tnXY = P([30, 46], [50, 18]);
  const tpB = P([VW * U * 0.2, VW * U * 0.4], [VW * U * 0.4, VW * U * 0.64]).map(Math.round), tpXY = P([70, 46], [50, 51]);   // phone frame: no hand (it would overlap the phone)
  const tNote = note({ sub: 'Install a program' }, tnB, tnXY, { s1: 1 });
  const tPhone = spare(0, tpB, tpXY);
  const [THW, THH] = BX(...P([40, 20], [70, 13]));
  const trHand = put(K.portrait ? '<div></div>' : `<div style="width:${THW}px;height:${THH}px;display:flex;justify-content:flex-end">${handH(THH)}</div>`, P([86, 74], [84, 52]));
  const trap = [tNote, tPhone, trHand];
  const cHow = cap('How it worked here', MONEY), cMeets = cap('He meets you again and again');
  shot(S('idea7') - 0.1, [...trap, cHow]);
  trap.forEach(x => { set(x, S('idea7') + 0.1, { du: 3.2 }); to(x, S('idea7') + 0.1, 1.0, { du: 0 }, 'out'); });
  swap(S('idea8'), cHow, cMeets);
  const cHuge = cap('A huge reward, a small action', MONEY);
  swap(S('idea9') - 0.1, cMeets, cHuge);
  const pulse = (it, t, k = 1.08) => { to(it, t, 0.25, { s: k }); to(it, t + 0.25, 0.35, { s: 1 }); };
  pulse(tNote, S('idea9') + 0.3);
  // idea10: the phone comes forward, macro, its one big switch turns on
  const cHide = cap('Ways to hide it', MONEY);
  swap(S('idea10') - 0.1, cHuge, cHide);
  const [cu, cv] = UV(...tpXY), [ou, ov] = UV(...P([50, 42], [50, 42]));
  to(tPhone, S('idea10') + 0.1, 0.6, { du: ou - cu, dv: ov - cv, s: P(1.75, 1.25) }); set(tPhone, S('idea10') + 0.1, {});
  to(tNote, S('idea10'), 0.3, { o: 0 }); to(trHand, S('idea10'), 0.3, { o: 0 });          // nothing overlaps the close-up
  to(tPhone, S('idea10') + 0.9, 0.35, { ap: 1, off: 0, kx: 1 });
  to(tPhone, E('idea10') - 0.1, 0.5, { du: 0, dv: 0, s: 1 });
  to(tNote, E('idea10') + 0.2, 0.3, { o: 1 }); to(trHand, E('idea10') + 0.2, 0.3, { o: 1 });
  const cAsk = cap('Then the company is asked to pay', RED);
  swap(S('idea11') - 0.1, cHide, cAsk);
  // idea12: the warning signs on the same close-up, each object answering its word
  const cWarn = cap('Warning signs', MONEY), cStr = cap('A stranger', RED), cRew = cap('A huge reward', RED), cSmall = cap('A small action', RED), cSec = cap('Secrecy', RED);
  swap(S('idea12') - 0.1, cAsk, cWarn);
  swap(F('idea12', 0.22), cWarn, cStr); to(trHand, F('idea12', 0.22), 0.3, { du: -0.5 }); to(trHand, F('idea12', 0.22) + 0.5, 0.3, { du: 0 });
  swap(F('idea12', 0.4), cStr, cRew); pulse(tNote, F('idea12', 0.4));
  swap(F('idea12', 0.58), cRew, cSmall); pulse(tNote, F('idea12', 0.58), 1.06);
  swap(F('idea12', 0.78), cSmall, cSec); pulse(tPhone, F('idea12', 0.78));
  // the defence: an unknown memory stick stops short of the port, then goes away
  const [UW, UH] = BX(...P([92, 66], [94, 56]));
  const usbBase = put(`<div style="position:relative;width:${UW}px;height:${UH}px">
    <div style="position:absolute;right:0;top:${UH * 0.08}px;width:${UW * 0.42}px;height:${UH * 0.84}px;background:${OBJ};border-radius:${UH * 0.05}px 0 0 ${UH * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373"></div>
    <div style="position:absolute;right:${UW * 0.42 - UW * 0.012}px;top:${UH * 0.44}px;width:${UW * 0.04}px;height:${UH * 0.13}px;background:#0b111b;border-radius:4px"></div>
    <div style="position:absolute;right:${UW * 0.02}px;top:${UH * 0.14}px;width:${UW * 0.38}px;white-space:normal">${tx(P('Work computer', 'Work PC'), OT * P(1.2, 0.85), SEC, 800)}</div></div>`, OXY);
  const usbW = UW * 0.42;
  const stick = put(`<svg width="${usbW}" height="${usbW / 3}" viewBox="0 0 120 40"><rect x="0" y="4" width="80" height="32" rx="7" fill="#1d232d" stroke="#5d6a7d" stroke-width="2"/><circle cx="14" cy="20" r="4" fill="${RED}"/><path d="M80 10 H118 V30 H80Z" fill="#c9d5e3"/><rect x="92" y="15" width="7" height="4" fill="#5d6a7d"/><rect x="104" y="15" width="7" height="4" fill="#5d6a7d"/></svg>`,
    [50 + (-(UW / 2) + usbW / 2 + UW * 0.02) / (VW * U) * 100, OXY[1]]);
  const cNever = cap('Never install or plug it in', MINT, { pre: 'Imagine' });
  bg(S('idea13') - 0.3, 'win2');
  shot(S('idea13') - 0.1, [usbBase, stick, cNever]);
  const gap = (UW - UW * 0.42 - usbW - UW * 0.02) / U;
  to(stick, S('idea13') + 0.5, 1.4, { du: gap - 0.25 }, 'out'); to(stick, S('idea13') + 2.6, 1.0, { du: -0.4, o: 0.25 }, 'in');
  main(S('idea14') - 0.4, E('idea14') + 0.3, '04', [{ zm: 1.1, fx: 0.48, fy: 0.45 }, { zm: 1, fx: 0.3, fy: 0.45 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.45 }]);
  const cTell = cap('Tell someone the same day', MINT);
  shot(S('idea14') - 0.1, [cTell]);

  // =====================================================================  REMEMBER  close1-close3 (actions only, no closing words)
  // close1: he spoke up (sc02, slow pull back); close2: the note slid across (sc06); close3: Stop (sc03), Check another way (directory), Tell someone (sc04)
  main(S('close1') - 0.4, E('close1') + 0.3, '02', [{ zm: 1.8, fx: 0.28, fy: 0.42 }, { zm: 1, fx: 0.28, fy: 0.45 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.45 }]);
  const cSpoke = cap('One employee spoke up', MINT);
  shot(S('close1') - 0.1, [cSpoke]);
  main(S('close2') - 0.4, E('close2') + 0.3, '06', [{ zm: 1.08, fx: 0.5, fy: 0.55 }, { zm: 1, fx: 0.5, fy: 0.55 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.45 }]);
  const cKeep = cap('Do not keep it to yourself', MONEY);
  shot(S('close2') - 0.1, [cKeep]);
  drop(S('close3') - 0.2, cKeep);
  // "Stop": he raises his hand
  main(S('close3') - 0.3, S('close3') + dur('close3') * 0.3, '03', [{ zm: 1.3, fx: 0.32, fy: 0.45 }, { zm: 1, fx: 0.32, fy: 0.45 }], [{ zm: 1.4, fx: 0.32, fy: 0.45 }, { zm: 1.05, fx: 0.32, fy: 0.45 }]);
  bg(S('close3') + dur('close3') * 0.25, 'cab4', 0.25);
  // "Check another way": the company directory, open on one entry
  const [DRW, DRH] = BX(...P([74, 64], [92, 56]));
  const pageL = `<div style="flex:1;background:${IVORY};padding:${OT * 0.6}px;box-sizing:border-box;border-radius:${OT * 0.3}px 0 0 ${OT * 0.3}px">${tx('Company directory', OT, NAVY, 800)}<div style="margin-top:${OT * 0.6}px">${bars(8, OT * 0.9, '#d9d0bd')}</div></div>`;
  const pageR = `<div style="flex:1;background:${IVORY};padding:${OT * 0.6}px;box-sizing:border-box;border-radius:${P(`0 ${OT * 0.3}px ${OT * 0.3}px 0`, `${OT * 0.3}px`)};display:flex;flex-direction:column;justify-content:center">
    <div style="border:${OT * 0.12}px solid ${MONEY};border-radius:${OT * 0.3}px;padding:${OT * 0.5}px;background:#fff8e6">${tx('HR manager', OT * 1.4, NAVY, 800)}<div style="display:flex;align-items:center;gap:${OT * 0.4}px;margin-top:${OT * 0.4}px">${handset(OT * 1.2, '#2f7f68')}${tx('Official contact', OT, '#2f7f68', 800)}</div></div></div>`;
  const dir = put(`<div style="width:${DRW}px;height:${DRH}px;display:flex;gap:${P(6, 0)}px;box-shadow:0 18px 50px rgba(0,0,0,.5);border-radius:${OT * 0.3}px">${P(pageL, '')}${pageR}</div>`, OXY);
  const dc = dur('close3');
  shot(S('close3') + dc * 0.25, [dir], { d: 0.25 });
  // "Tell someone": he speaks to his manager (sc04); held to the end
  main(S('close3') + dc * 0.62, E('close3') + 4, '04', [{ zm: 1.1, fx: 0.48, fy: 0.45 }, { zm: 1, fx: 0.3, fy: 0.45 }], [{ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.45 }]);
  shot(S('close3') + dc * 0.62, [], { d: 0.25 });
}
