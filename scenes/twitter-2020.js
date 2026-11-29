// twitter-2020 "The Help Desk Call". Design: lessons/twitter-2020/designB-chatgpt.md (Stage B) + designB-gemini-fixes.md.
// One big literal object per beat, each replacing the last (no lists, no split screen). People: cast pictures only (p9 = IT help desk).
// The hacker never has a face: only his desk, laptop, headset and hands.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1426', DEV = '#23354D', SURF = '#E8EEF5', TXT = '#F4F7FC', SEC = '#94A8BF', AMB = '#F2B84B', RED = '#F06464', MINT = '#42C9A0', INK = '#16243a';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout helpers (design coordinates: % of the stage, centre x/y from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h, asp) => { let W = w / 100 * VW * U, H = h / 100 * VH * U; if (asp) { if (W / H > asp) W = H * asp; else H = W / asp; } return [Math.round(W), Math.round(H)]; };
  let zc = 200;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(54, 88), FIG = P(112, 160), MINF = P(34, 58);     // caption 6%+ of the frame height, object text 4%+
  const fit = (base, cap) => Math.min(Math.max(base, MINF), cap);
  // every caption sits on a soft dark band, so it reads over the pictures
  const BAND = `background:rgba(8,14,26,.82);border-radius:${Math.round(CAP * 0.34)}px;box-shadow:0 10px 34px rgba(0,0,0,.4);box-sizing:border-box;max-width:100%`;
  const cap = (s, xy, { c = TXT, size = CAP, w = P(86, 92), anchor } = {}) =>
    put(`<div style="width:${w / 100 * VW * U}px;display:flex;justify-content:center;white-space:normal"><div style="${BAND};text-align:center;padding:${Math.round(size * 0.2)}px ${Math.round(size * 0.45)}px ${Math.round(size * 0.24)}px">${tx(s, size, c)}</div></div>`, xy, anchor ? { anchor } : {});
  const fig = (num, word, c, xy) => put(`<div style="width:${P(90, 92) / 100 * VW * U}px;display:flex;justify-content:center;white-space:normal"><div style="${BAND};text-align:center;display:flex;flex-direction:${P('row', 'column')};justify-content:center;align-items:center;gap:${P(26, 0)}px;padding:${P('4px 40px', '8px 40px')}">` +
    tx(num, FIG, c, 800) + (word ? tx(word, CAP * P(1.1, 1), c) : '') + '</div></div>', xy);

  // ------------------------------------------------------------ the illustrated scenes (web/art/twitter-2020/scNN.png), full frame, slow push-in or pan
  // main scenes (sc01 call1, sc02 page4, sc03 rev1, sc04 back4) fill the frame; elsewhere a dimmed crop WITHOUT faces sits behind the objects
  const IA = 1672 / 941;
  let pz = 3, curPic = null;
  function pic(n, init, veil = 0) {
    const PW = VW * U, PH = VH * U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:${BG}"><img src="${K.art}twitter-2020/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0">${veil ? `<div style="position:absolute;inset:0;background:rgba(11,20,38,${veil})"></div>` : ''}</div>`,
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
  // background crops: [picture, laptop crop, phone crop]; none shows a face
  const B = {
    win1: ['01', { zm: 2.3, fx: 0.8, fy: 0.35 }, { zm: 1.1, fx: 0.86, fy: 0.42 }],      // her window and curtains
    winB: ['01', { zm: 1.9, fx: 0.86, fy: 0.55 }, { zm: 1.25, fx: 0.9, fy: 0.6 }],
    desk1: ['01', { zm: 2.2, fx: 0.8, fy: 0.76 }, { zm: 1.4, fx: 0.8, fy: 0.72 }],      // her laptop on the desk
    win2: ['02', { zm: 2.1, fx: 0.86, fy: 0.42 }, { zm: 1.15, fx: 0.9, fy: 0.45 }],
    desk2: ['02', { zm: 2.2, fx: 0.82, fy: 0.78 }, { zm: 1.4, fx: 0.82, fy: 0.72 }],
    shelf3: ['03', { zm: 2.6, fx: 0.9, fy: 0.4 }, { zm: 1, fx: 0.93, fy: 0.5 }],       // the caller's shelves
    plant3: ['01', { zm: 3, fx: 0.93, fy: 0.3 }, { zm: 1.5, fx: 0.95, fy: 0.35 }],      // her curtain, close
  };
  function bg(t, k, d = 0.5) {
    const [n, l, p] = B[k], init = P(l, p), it = scene(t, pic(n, init, 0.58), d);
    drift(it, Math.max(0, t), 9, { zm: init.zm * 1.07 }); return it;
  }
  function main(t, n, a, b, len) { const it = scene(t, pic(n, a)); drift(it, t + 0.5, len, b); return it; }
  // cards on a main picture: beside the people on the laptop, below the faces on the phone
  const PCXY = P([75, 44], [50, 63]), PCAP = P([50, 97], [50, 97]);
  const pc = (s, c = TXT) => cap(s, PCAP, { c, anchor: 'b' });
  const RIGXY = [77, 42], RIGB = [24, 72];
  const rc = (s, c) => P(cap(s, [33, 97], { c, w: 58, anchor: 'b' }), scap(s, c));   // caption left of the approval phone

  // ------------------------------------------------------------ shots: the new object fades in on top, the old one leaves under it
  let cur = [];
  function shot(t, list, { d = 0.35, scale = 0.97 } = {}) {
    // the old object leaves first (0.2 s), then the new one comes in: no two texts ever mix
    for (const it of cur) if (!list.includes(it)) fadeOut(it, t, Math.min(0.2, d));
    for (const it of list) if (!cur.includes(it)) fadeIn(it, t + Math.min(0.2, d), d, scale ? { scale } : {});
    cur = list;
  }
  const add = (t, it) => { if (!cur.includes(it)) { fadeIn(it, t, 0.35, { scale: 0.97 }); cur = [...cur, it]; } return it; };
  const drop = (t, it) => { fadeOut(it, t, 0.2); cur = cur.filter(x => x !== it); };
  const swap = (t, a, b) => { drop(t, a); add(t + 0.22, b); };
  const cut = (t, it) => { set(it, t, { o: 1 }); cur = [...cur, it]; };

  // ------------------------------------------------------------ small drawings
  const dots = h => ['#f0998f', '#f3cf7a', '#9ad6a3'].map(c => `<i style="display:inline-block;width:${h}px;height:${h}px;border-radius:50%;background:${c}"></i>`).join('');
  const bars = (n, sw, sh, top, col = '#c3cfdd') => Array.from({ length: n }, (_, i) => `<div style="position:absolute;left:${sw * 0.08}px;top:${top + i * sh * 0.08}px;width:${sw * (0.84 - (i % 3) * 0.14)}px;height:${sh * 0.038}px;border-radius:${sh}px;background:${col}"></div>`).join('');
  const topbar = (sw, sh, title = '', col = '#c9d5e3') => `<div style="position:absolute;left:0;top:0;right:0;height:${sh * 0.12}px;background:${col};display:flex;align-items:center;gap:${sh * 0.018}px;padding:0 ${sw * 0.035}px">${dots(sh * 0.035)}` +
    `<div style="flex:1;margin-left:${sw * 0.03}px;height:${sh * 0.055}px;border-radius:${sh}px;background:#f4f7fc"></div>` + '</div>';
  const field = (lbl, f) => `<div style="height:${f * 1.6}px;border-radius:${f * 0.25}px;background:#fff;border:${Math.max(2, f * 0.06)}px solid #b8c6d8;display:flex;align-items:center;padding:0 ${f * 0.4}px">${tx(lbl, f, '#7b8ba1', 600)}</div>`;
  const btn = (s, f, bg, c = '#fff', extra = '') => `<div style="height:${f * 1.6}px;border-radius:${f * 0.3}px;background:${bg};display:flex;align-items:center;justify-content:center;${extra}">${tx(s, f, c)}</div>`;
  const mid = (top, w, gap, inner) => `<div style="position:absolute;left:50%;top:${top}px;transform:translate(-50%,-50%);width:${w}px;display:flex;flex-direction:column;gap:${gap}px">${inner}</div>`;
  const silh = (c = '#6d8199') => `<svg viewBox="0 0 40 40" width="100%" height="100%"><circle cx="20" cy="15" r="7.5" fill="${c}"/><path d="M6 40 Q6 24 20 24 Q34 24 34 40 Z" fill="${c}"/></svg>`;
  const handset = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="${c}"/></svg>`;
  const headsetSvg = (W, H, c = '#94A8BF') => `<svg width="${W}" height="${H}" viewBox="0 0 100 100"><path d="M20 56 A30 30 0 0 1 80 56" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><rect x="9" y="48" width="20" height="32" rx="9" fill="#3b5573" stroke="${c}" stroke-width="2"/><rect x="71" y="48" width="20" height="32" rx="9" fill="#3b5573" stroke="${c}" stroke-width="2"/><path d="M19 79 Q24 93 46 92" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="92" rx="7" ry="5" fill="${AMB}"/></svg>`;
  const handsSvg = (W, H) => `<svg width="${W}" height="${H}" viewBox="0 0 200 60" preserveAspectRatio="xMidYMax meet"><g fill="#c48d66"><rect x="30" y="6" width="50" height="42" rx="19"/><rect x="120" y="6" width="50" height="42" rx="19"/></g><g fill="#0d141f"><rect x="33" y="40" width="44" height="22"/><rect x="123" y="40" width="44" height="22"/></g></svg>`;
  const mugSvg = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M6 8 H28 V32 Q28 38 22 38 H12 Q6 38 6 32Z" fill="${AMB}"/><path d="M28 14 Q38 14 38 21 Q38 28 28 28" fill="none" stroke="${AMB}" stroke-width="4"/></svg>`;
  const plantSvg = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M20 24 Q8 18 6 6 Q18 8 20 24 Q22 8 34 6 Q32 18 20 24" fill="${MINT}"/><path d="M11 24 H29 L26 39 H14Z" fill="#b5835a"/></svg>`;
  const lampSvg = s => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><path d="M12 4 H28 L33 16 H7Z" fill="${AMB}"/><rect x="19" y="16" width="2.5" height="20" fill="${SEC}"/><rect x="11" y="35" width="18" height="4" rx="2" fill="${SEC}"/></svg>`;

  // ------------------------------------------------------------ devices
  function device(W, H, scr = () => '', o = {}) {             // phone or tablet: slate case, screen inside
    const pad = Math.min(W, H) * (o.pad || 0.055), sw = W - 2 * pad, sh = H - 2 * pad;
    const inner = o.backside ? `<div style="position:absolute;left:${W * 0.12}px;top:${W * 0.1}px;width:${W * 0.28}px;height:${W * 0.28}px;border-radius:${W * 0.08}px;background:#15223a;box-shadow:inset 0 0 0 ${W * 0.02}px #2f4664"></div>` :
      `<div style="position:relative;width:${sw}px;height:${sh}px;border-radius:${Math.min(W, H) * 0.09}px;background:${o.scr || '#0d1522'};overflow:hidden;white-space:normal">${scr(sw, sh)}</div>`;
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${o.case || DEV};border-radius:${Math.min(W, H) * 0.15}px;padding:${pad}px;box-shadow:0 ${H * 0.03}px ${H * 0.08}px rgba(0,0,0,.55),inset 0 0 0 ${Math.max(2, W * 0.01)}px #3a5373">${inner}</div>`;
  }
  const lit = (sw, sh) => `<div style="position:absolute;inset:0;background:linear-gradient(170deg,#1f3a60,#0f1c30)"></div>`;
  const scrIncoming = (txt = 'Incoming call') => (sw, sh) => lit(sw, sh) +
    `<div style="position:absolute;left:50%;top:${sh * 0.36}px;transform:translate(-50%,-50%);width:${sw * 0.42}px;height:${sw * 0.42}px;border-radius:50%;background:${AMB};display:grid;place-items:center">${handset(sw * 0.22, INK)}</div>` +
    (txt ? `<div style="position:absolute;left:5%;right:5%;top:${sh * 0.56}px;text-align:center">${tx(txt, sw * 0.145, TXT)}</div>` : '');
  const scrOnCallT = txt => (sw, sh) => lit(sw, sh) +
    `<div style="position:absolute;left:50%;top:${sh * 0.36}px;transform:translate(-50%,-50%);width:${sw * 0.42}px;height:${sw * 0.42}px;border-radius:50%;background:${MINT};display:grid;place-items:center">${handset(sw * 0.22, INK)}</div>` +
    (txt ? `<div style="position:absolute;left:6%;right:6%;top:${sh * 0.56}px;text-align:center">${tx(txt, sw * 0.145, TXT)}</div>` : '');
  const scrOnCall = scrOnCallT('On a call');
  const scrApprove = st => (sw, sh) => lit(sw, sh) +
    `<div style="position:absolute;left:5%;right:5%;top:${sh * 0.2}px;text-align:center">${tx('Approve this sign-in?', sw * 0.15, TXT)}</div>` +
    `<div style="position:absolute;left:12%;right:12%;top:${sh * 0.64}px;height:${sh * 0.12}px;border-radius:${sh * 0.06}px;background:${st ? RED : AMB};display:grid;place-items:center">${tx(st ? 'Approved' : 'Approve', sw * 0.135, st ? '#fff' : INK)}</div>`;
  const scrPost = (sw, sh) => { const f = fit(Math.min(sw * 0.11, sh * 0.1), sw * 0.16); return `<div style="position:absolute;inset:0;background:${SURF}"></div><div style="position:absolute;left:0;right:0;top:0;height:${sh * 0.2}px;background:#3b5573"></div>` +
    `<div style="position:absolute;left:${sw * 0.08}px;top:${sh * 0.12}px;width:${f * 1.9}px;height:${f * 1.9}px;border-radius:50%;background:${SEC};border:${f * 0.12}px solid ${SURF}">${silh()}</div>` +
    `<div style="position:absolute;left:7%;right:7%;top:${sh * 0.38}px;border-left:${f * 0.18}px solid ${RED};padding-left:${f * 0.4}px">${tx('Send bitcoin. Get double back.', f, INK)}</div>`; };
  const PHB = P([42, 88], [84, 66]);                          // the phone alone, laptop frame and phone frame
  const phoneIt = (scr, xy, box = PHB, o = {}) => { const [W, H] = BX(...box, 0.5); const it = put(device(W, H, scr, o), xy); it.W = W; it.H = H; return it; };

  function laptop(W, H, scr, o = {}) {
    const lw = W * 0.86, lh = H * 0.88, pad = Math.max(8, lw * 0.03), sw = lw - 2 * pad, sh = lh - 2 * pad;
    return `<div style="position:relative;width:${W}px;height:${H}px">
      <div style="position:absolute;left:${(W - lw) / 2}px;top:0;width:${lw}px;height:${lh}px;background:${o.case || DEV};border-radius:${pad * 1.3}px;padding:${pad}px;box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373">
        <div style="position:relative;width:${sw}px;height:${sh}px;background:${o.scr || SURF};border-radius:${pad * 0.4}px;overflow:hidden;white-space:normal">${scr(sw, sh)}</div></div>
      <div style="position:absolute;left:0;bottom:0;width:${W}px;height:${H * 0.1}px;background:${o.base || '#2f4664'};border-radius:${H * 0.012}px ${H * 0.012}px ${H * 0.05}px ${H * 0.05}px"></div>
      <div style="position:absolute;left:${W * 0.42}px;bottom:${H * 0.065}px;width:${W * 0.16}px;height:${H * 0.02}px;background:#1b2a3f;border-radius:0 0 8px 8px"></div></div>`;
  }
  const win = (W, H, scr) => `<div style="position:relative;width:${W}px;height:${H}px;background:${SURF};border-radius:${Math.min(W, H) * 0.04}px;overflow:hidden;white-space:normal;box-shadow:0 18px 50px rgba(0,0,0,.5)">${scr(W, H)}</div>`;
  function monitor(W, H, scr) {
    const mh = H * 0.84, pad = W * 0.025, sw = W - 2 * pad, sh = mh - 2 * pad;
    return `<div style="position:relative;width:${W}px;height:${H}px"><div style="width:${W}px;height:${mh}px;background:${DEV};border-radius:${pad * 1.3}px;padding:${pad}px;box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373">
      <div style="position:relative;width:${sw}px;height:${sh}px;background:#102038;border-radius:${pad * 0.5}px;overflow:hidden;white-space:normal">${scr(sw, sh)}</div></div>
      <div style="position:absolute;left:${W * 0.45}px;top:${mh}px;width:${W * 0.1}px;height:${H * 0.11}px;background:#2f4664"></div>
      <div style="position:absolute;left:${W * 0.3}px;bottom:0;width:${W * 0.4}px;height:${H * 0.06}px;border-radius:${H * 0.02}px;background:#2f4664"></div></div>`;
  }

  // ------------------------------------------------------------ screens (sw, sh = screen size in px)
  const scrDoc = (st = 0) => (sw, sh) => topbar(sw, sh) +
    `<div style="position:absolute;left:${sw * 0.08}px;top:${sh * 0.2}px;width:${sw * 0.45}px;height:${sh * 0.065}px;border-radius:${sh}px;background:#5b7394"></div>` + bars(6, sw, sh, sh * 0.34) +
    (st ? `<div style="position:absolute;inset:0;background:rgba(11,20,38,${st === 2 ? 0.25 : 0.62})"></div>
      <div style="position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:max-content;max-width:${sw * 0.9}px;padding:${sh * 0.04}px ${sw * 0.05}px;border-radius:${sh * 0.05}px;background:${st === 2 ? SEC : RED};text-align:center">${tx(st === 2 ? 'Reconnecting…' : 'VPN disconnected', fit(Math.min(sw * 0.085, sh * 0.14), sh * 0.15), st === 2 ? INK : '#fff')}</div>` : '');
  const scrSignin = (sw, sh) => { const f = fit(Math.min(sw * 0.055, sh * 0.075), sh / 8.6); return topbar(sw, sh) +
    mid(sh * 0.56, Math.min(sw * 0.7, f * 11), f * 0.55, tx('Staff sign-in', f * 1.3, INK) + field('Name', f) + field('Password', f) + btn('Sign in', f, '#3b5f8a')); };
  const scrGranted = (sw, sh) => { const f = Math.min(sw * 0.09, sh * 0.13); return `<div style="position:absolute;inset:0;background:#0f1a2b"></div>` +
    mid(sh * 0.5, sw * 0.86, f * 0.3, `<div style="text-align:center">${tx('✓', f * 1.4, RED)}${tx('Access granted', f, RED)}</div>`); };
  const scrSession = (sw, sh) => { const f = Math.min(sw * 0.07, sh * 0.1); return topbar(sw, sh) +
    mid(sh * 0.56, sw * 0.84, f * 0.4, `<div style="text-align:center">${tx('Signed in', f, INK)}</div>` + [0, 1, 2].map(i => `<div style="height:${sh * 0.09}px;border-radius:${sh * 0.02}px;background:${i ? '#c9d5e3' : '#9fb3cc'}"></div>`).join('')); };
  const scrAcct = (sw, sh) => { const f = fit(Math.min(sw * 0.055, sh * 0.08), sh / 7.5); return topbar(sw, sh) +
    mid(sh * 0.57, Math.min(sw * 0.76, f * 13), f * 0.6, tx('Account management', f * 1.3, INK) +
      field('Account email', f) +
      btn('Reset password', f * 1.15, RED, '#fff')); };
  const scrTornado = dis => (sw, sh) => { const f = fit(Math.min(sw * 0.055, sh * 0.08), sh / 9.5); return topbar(sw, sh) +
    mid(sh * 0.57, sw * 0.82, f * 0.5, tx('Weather service', f * 1.1, '#3b4d66') + `<div style="border:${f * 0.08}px solid #b8c6d8;border-radius:${f * 0.3}px;background:#fff;padding:${f * 0.6}px ${f * 0.8}px">${tx('TORNADO ALERT', f * 1.55, '#c2410c', 800)}<div style="margin-top:${f * 0.4}px;height:${f * 0.4}px;width:90%;border-radius:${f}px;background:#d5dee9"></div><div style="margin-top:${f * 0.3}px;height:${f * 0.4}px;width:64%;border-radius:${f}px;background:#d5dee9"></div></div>` +
      `<div style="display:flex;justify-content:flex-end">${btn(dis ? '🔒 Post' : 'Post', f, dis ? '#b8c3d1' : '#3b5f8a', dis ? '#6b7a8f' : '#fff', `width:${f * 6}px`)}</div>`); };
  const scrAlert = (s, c, icon = '!') => (sw, sh) => { const f = fit(Math.min(sw * 0.075, sh * 0.12), sh * 0.16); return mid(sh * 0.5, sw * 0.84, 0,
    `<div style="display:flex;align-items:center;gap:${f * 0.6}px;background:#1b2f4d;border-left:${f * 0.25}px solid ${c};border-radius:${f * 0.3}px;padding:${f * 0.7}px ${f * 0.8}px"><div style="flex:none;width:${f * 1.6}px;height:${f * 1.6}px;border-radius:50%;background:${c};display:grid;place-items:center">${tx(icon, f * 1.1, INK, 800)}</div>${tx(s, f, TXT)}</div>`); };
  const scrEmail = (sw, sh) => { const f = fit(Math.min(sw * 0.07, sh * 0.11), sh * 0.15); return `<div style="position:absolute;inset:0;background:linear-gradient(160deg,#2a4366,#14243a)"></div>` +
    mid(sh * 0.5, sw * 0.8, 0, `<div style="display:flex;align-items:center;gap:${f * 0.6}px;background:${SURF};border-radius:${f * 0.35}px;padding:${f * 0.6}px ${f * 0.7}px;box-shadow:0 10px 30px rgba(0,0,0,.4)"><div style="flex:none;width:${f * 1.7}px;height:${f * 1.7}px;border-radius:50%;background:${AMB};display:grid;place-items:center">${tx('@', f * 1.1, INK, 800)}</div><div style="flex:1">${tx('New email', f, INK)}<div style="margin-top:${f * 0.3}px;height:${f * 0.35}px;width:80%;border-radius:${f}px;background:#c3cfdd"></div></div></div>`); };
  const scrContacts = st => (sw, sh) => { const f = fit(Math.min(sw * 0.055, sh * 0.08), sh / 8.2); return topbar(sw, sh) +
    mid(sh * 0.57, Math.min(sw * 0.84, f * 14), f * 0.5, tx('Company contacts', f * 1.25, INK) +
      `<div style="display:flex;flex-direction:column;gap:${f * 0.45}px;background:#fff;border-radius:${f * 0.35}px;padding:${f * 0.5}px;border:${f * 0.12}px solid ${st ? AMB : '#c9d5e3'}"><div style="display:flex;align-items:center;gap:${f * 0.5}px"><div style="flex:none;width:${f * 1.6}px;height:${f * 1.6}px;border-radius:50%;background:${DEV};display:grid;place-items:center">${headsetSvg(f * 1.15, f * 1.15)}</div>` +
      `${tx('IT help desk', f * 1.1, INK)}</div>${btn(st === 2 ? 'Calling' : 'Call', f, st === 2 ? '#2a8f72' : MINT, '#fff')}</div>`); };
  const scrReport = sent => (sw, sh) => { const f = fit(Math.min(sw * 0.055, sh * 0.08), sh / 8.6); return topbar(sw, sh) +
    mid(sh * 0.57, Math.min(sw * 0.78, f * 14), f * 0.6, tx('Report a suspicious call', f * 1.25, INK) +
      `<div style="height:${f * 3}px;border-radius:${f * 0.25}px;background:#fff;border:${f * 0.06}px solid #b8c6d8;position:relative">${bars(2, f * 12, f * 3.4, f * 0.6)}</div>` +
      btn(sent ? '✓ Report sent' : 'Send report', f * 1.1, sent ? MINT : AMB, sent ? '#fff' : INK)); };

  // ------------------------------------------------------------ paper, cards, people
  function profile(W, H, { label = '', post = 0, hue = '#3b5573', taken = 0 } = {}) {
    const m = Math.min(W, H), av = m * 0.24, f = m * 0.075, hh = H * 0.26;
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${SURF};border-radius:${m * 0.05}px;overflow:hidden;white-space:normal;box-shadow:0 18px 50px rgba(0,0,0,.5);${taken ? `outline:${m * 0.012}px solid ${RED};` : ''}">
      <div style="position:absolute;left:0;right:0;top:0;height:${hh}px;background:${hue}"></div>
      <div style="position:absolute;left:${W * 0.06}px;top:${hh - av / 2}px;width:${av}px;height:${av}px;border-radius:50%;background:${SEC};border:${m * 0.015}px solid ${SURF};overflow:hidden">${silh('#5d7089')}</div>
      <div style="position:absolute;left:${W * 0.06 + av + m * 0.05}px;right:${W * 0.05}px;top:${hh + m * 0.02}px">${label ? tx(label, f * 1.15, INK) : `<div style="height:${f * 0.7}px;width:55%;border-radius:${f}px;background:#9fb0c4"></div>`}<div style="margin-top:${f * 0.35}px;height:${f * 0.45}px;width:32%;border-radius:${f}px;background:#c3cfdd"></div></div>
      ${taken ? `<div style="position:absolute;right:${W * 0.04}px;top:${hh * 0.22}px;background:${RED};border-radius:${f * 0.4}px;padding:${f * 0.15}px ${f * 0.5}px">${tx('Taken over', f * 1.2, '#fff')}</div>` : ''}
      <div style="position:absolute;left:${W * 0.06}px;right:${W * 0.06}px;top:${Math.max(H * 0.56, hh + av / 2 + m * 0.05)}px;bottom:${H * 0.07}px;border-radius:${m * 0.03}px;background:#fff;${post ? `border:${m * 0.012}px solid ${RED};` : ''}display:flex;align-items:center;padding:0 ${W * 0.04}px">
        ${post ? tx('Send bitcoin. Get double back.', f * 1.35, INK) : `<div style="width:100%">${[0.9, 0.7, 0.5].map(w => `<div style="height:${f * 0.45}px;width:${w * 100}%;margin:${f * 0.3}px 0;border-radius:${f}px;background:#d5dee9"></div>`).join('')}</div>`}</div></div>`;
  }
  function badge(W, H) {
    const f = Math.min(W * 0.075, H * 0.16);
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${SURF};border-radius:${H * 0.08}px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.5)">
      <div style="position:absolute;left:50%;top:${H * 0.05}px;transform:translateX(-50%);width:${W * 0.16}px;height:${H * 0.06}px;border-radius:${H}px;background:#9fb0c4"></div>
      <div style="position:absolute;left:${W * 0.06}px;top:${H * 0.2}px;width:${H * 0.6}px;height:${H * 0.62}px;border-radius:${H * 0.05}px;background:#c9d5e3;overflow:hidden">${silh('#7d90a8')}</div>
      <div style="position:absolute;left:${W * 0.1 + H * 0.6}px;right:${W * 0.06}px;top:${H * 0.24}px">${tx('STAFF', f * 1.3, '#3b5f8a', 800, 'letter-spacing:.12em')}
        <div style="margin-top:${f * 0.5}px;height:${f * 0.5}px;width:90%;border-radius:${f}px;background:#9fb0c4"></div><div style="margin-top:${f * 0.4}px;height:${f * 0.5}px;width:60%;border-radius:${f}px;background:#c3cfdd"></div></div>
      <div style="position:absolute;left:0;right:0;bottom:0;height:${H * 0.1}px;background:${AMB}"></div></div>`;
  }
  const paper = (W, H, inner) => `<div style="position:relative;width:${W}px;height:${H}px;background:#f7f4ec;border-radius:${Math.min(W, H) * 0.02}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;padding:${Math.min(W, H) * 0.08}px">${inner}</div>`;
  const docMain = (W, H, oct) => { const f = Math.min(W, H) * P(0.075, 0.085); return paper(W, H, `<div style="border-bottom:${f * 0.12}px solid #3b5573;padding-bottom:${f * 0.4}px">${tx('New York State', f, '#53657d')}${tx('Investigation', f * 1.45, INK, 800)}</div>` +
    (oct ? `<div style="margin-top:${f * 0.5}px">${tx('Report · October 2020', f * 1.05, '#b7791f')}</div>` : '') +
    [0.95, 0.85, 0.92, 0.6].map(w => `<div style="margin-top:${f * 0.5}px;height:${f * 0.35}px;width:${w * 100}%;border-radius:${f}px;background:#d9d4c7"></div>`).join('')); };
  const docFind = (W, H) => { const f = Math.min(W, H) * P(0.075, 0.085); return paper(W, H, `${tx('Finding', f, '#53657d')}<div style="margin-top:${f * 0.6}px;background:#ffe7a8;border-radius:${f * 0.2}px;padding:${f * 0.5}px ${f * 0.6}px">${tx('Little extra protection for home workers', f * 1.45, INK, 800)}</div>`); };
  const receipt = (W, H, st) => { const f = Math.min(W, H) * 0.075; return `<div style="position:relative;width:${W}px;height:${H}px;background:${SURF};border-radius:${f * 0.5}px;box-shadow:0 18px 50px rgba(0,0,0,.5);padding:${f}px;white-space:normal">
    <div style="display:flex;align-items:center;gap:${f * 0.5}px"><div style="width:${f * 1.8}px;height:${f * 1.8}px;border-radius:50%;background:${AMB};display:grid;place-items:center">${tx('₿', f * 1.2, INK, 800)}</div>${tx('Bitcoin payment', f * 1.1, INK)}</div>
    ${[0.7, 0.5, 0.8].map(w => `<div style="display:flex;justify-content:space-between;margin-top:${f * 0.9}px"><div style="height:${f * 0.45}px;width:30%;border-radius:${f}px;background:#c3cfdd"></div><div style="height:${f * 0.45}px;width:${w * 50}%;border-radius:${f}px;background:#9fb0c4"></div></div>`).join('')}
    <div style="position:absolute;left:50%;bottom:${f * 1.1}px;transform:translateX(-50%) rotate(-6deg);border:${f * 0.16}px solid ${st ? MINT : RED};border-radius:${f * 0.3}px;padding:${f * 0.2}px ${f * 0.8}px">${tx(st ? 'BLOCKED' : 'SENT', f * 1.3, st ? '#1f8f6e' : '#d14343', 800, 'letter-spacing:.1em')}</div></div>`; };
  function personIt(n, xy, box, talk) {
    const [W, H] = BX(...box);
    const img = (s, op) => `<img src="${K.art}cast/p${n}_${s}.png" style="position:absolute;left:0;bottom:0;width:100%;height:94%;object-fit:contain;object-position:50% 100%;opacity:${op}">`;
    const it = put(`<div style="position:relative;width:${W}px;height:${H}px;border-radius:${Math.min(W, H) * 0.07}px;background:linear-gradient(180deg,#22385a,#16243a);overflow:hidden">${img('a', 1)}${talk ? img('b', 0) : ''}</div>`, xy);
    if (talk) { const [a, b] = it.node.querySelectorAll('img'); it.fn = t => { let open = false; if (t >= talk[0] && t < talk[1]) { const x = (t - talk[0]) * 6.5; open = (x % 1) < 0.5 && Math.sin(x * 1.7) > -0.6; } a.style.opacity = open ? 0 : 1; b.style.opacity = open ? 1 : 0; }; }
    return it;
  }

  // ------------------------------------------------------------ positions
  const BIG = P([50, 45], [50, 41]), CAPB = P([50, 91], [50, 80]);
  const SIDE = P([30, 50], [50, 40]), SCAP = P([72, 50], [50, 84]), SCW = P(40, 88);
  const MIDP = P([50, 45], [50, 40]);
  const bcap = (s, c) => cap(s, CAPB, { c });
  const scap = (s, c) => cap(s, SCAP, { c, w: SCW, size: P(64, 88) });
  const WINB = P([78, 74], [94, 56]);
  const winIt = (scr, xy = BIG, box = WINB) => { const [W, H] = BX(...box); return put(win(W, H, scr), xy); };
  const LAPB = P([76, 72], [94, 36]), LAPXY = P([50, 44], [50, 42]);
  const lapIt = (scr, o = {}, xy = LAPXY, box = LAPB) => { const [W, H] = BX(...box, 1.45); return put(laptop(W, H, scr, o), xy); };
  const MONB = P([76, 76], [94, 52]);
  const monIt = scr => { const [W, H] = BX(...MONB, 1.32); return put(monitor(W, H, scr), BIG); };
  const PAPXY = P([30, 50], [50, 40]), PAPB = P([46, 86], [90, 60]);
  const table = () => put(`<div style="width:${VW * U}px;height:${VH * U * 0.24}px;background:#15233a;border-top:${P(8, 10)}px solid #24384f"></div>`, P([50, 92], [50, 72]));
  const prop = (svg, xy) => { const s = P(120, 150); return put(svg(s), xy); };

  // the ringing: ±3° wobble and two flat amber arcs that expand
  const rings = (ph, t0, t1) => {
    const W = ph.W * 1.9, H = ph.H * 0.5;
    const it = el(`<svg width="${W}" height="${H}" viewBox="0 0 190 50"><path class="a1" d="M18 5 Q4 25 18 45 M172 5 Q186 25 172 45" fill="none" stroke="${AMB}" stroke-width="5" stroke-linecap="round"/><path class="a2" d="M8 0 Q-8 25 8 50 M182 0 Q198 25 182 50" fill="none" stroke="${AMB}" stroke-width="5" stroke-linecap="round"/></svg>`,
      { u: ph.init.u, v: ph.init.v, z: ph.z - 0.5 });
    const a1 = it.node.querySelector('.a1'), a2 = it.node.querySelector('.a2');
    it.fn = t => { const on = t >= t0 && t < t1, x = on ? ((t - t0) % 0.8) / 0.8 : 0; a1.style.opacity = on ? 1 - x * 0.6 : 0; a2.style.opacity = on ? Math.max(0, 1 - x * 1.4) : 0; it.node.firstChild.style.transform = `scaleX(${1 + x * 0.06})`; };
    for (let t = t0; t < t1 - 0.3; t += 0.8) [3, -3, 3, -3, 0].forEach((r, j) => to(ph, t + j * 0.08, 0.08, { r }, 'linear'));
    return it;
  };

  // the approval phone with the thumb; returns its parts
  function rig(xy, box = PHB) {
    const [W, H] = BX(...box, 0.5), pad = Math.min(W, H) * 0.055, sh = H - 2 * pad;
    const ph = put(device(W, H, scrApprove(0)), xy), ph2 = put(device(W, H, scrApprove(1)), xy);
    const bu = ph.init.u, bv = ph.init.v + (H / 2 - pad - 0.70 * sh) / U, bh = 0.12 * sh / U;
    const w = W * 0.3, h = w * 3.2;
    const th = el(`<svg width="${w}" height="${h}" viewBox="0 0 40 128"><rect x="1" y="0" width="38" height="140" rx="19" fill="#d39a73"/><rect x="8" y="4" width="24" height="30" rx="11" fill="#efcdb4"/><path d="M8 62 Q20 68 32 62" stroke="#b07a57" stroke-width="2.5" fill="none"/></svg>`,
      { u: bu + W / U * 0.5, v: bv - P(2.4, 2.0), anchor: 't', r: P(25, 58), z: ++zc });
    return { ph, ph2, th, near: { u: bu + 0.1, v: bv - bh / 2 - 0.28 }, press: { u: bu + 0.04, v: bv - bh * 0.1 } };
  }
  const pressAt = (R, t) => { to(R.th, t, 0.3, R.press); cut(t + 0.28, R.ph2); };

  // the big keys with masked dots (page3, idea loop): one desk at a time, never a split screen
  function desk(col, label, xy = P([50, 45], [50, 48]), box = P([80, 74], [94, 70])) {
    const [W, H] = BX(...box), kw = Math.min(W * 0.17, H * 0.26), f = Math.min(W, H) * 0.09;
    const keys = 'ASDFG'.split('').map(c => `<div class="ky" style="width:${kw}px;height:${kw}px;border-radius:${kw * 0.16}px;background:#3a5576;box-shadow:0 ${kw * 0.08}px 0 #15202f;display:grid;place-items:center">${tx(c, kw * 0.45, SURF)}</div>`).join('');
    const it = put(`<div style="width:${W}px;height:${H}px;background:${col};border-radius:${H * 0.06}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${H * 0.06}px;box-shadow:0 18px 50px rgba(0,0,0,.5)">
      <div style="width:${W * 0.8}px;height:${f * 1.9}px;border-radius:${f * 0.3}px;background:#fff;display:flex;align-items:center;padding:0 ${f * 0.5}px"><span class="dt" style="${FONT}font-size:${f * 1.5}px;letter-spacing:.12em;color:${INK}"></span></div>
      <div style="display:flex;gap:${kw * 0.18}px">${keys}</div><div style="width:${W * 0.86}px;white-space:normal">${tx(label, CAP, TXT, 700, 'text-align:center')}</div></div>`, xy, { props: { n: 0 } });
    const ks = [...it.node.querySelectorAll('.ky')], dt = it.node.querySelector('.dt'); let last = -1;
    it.fn = (t, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n; dt.textContent = '•'.repeat(Math.min(n, 10));
      ks.forEach((k, i) => { const on = n > 0 && i === (n * 3) % 5; k.style.background = on ? AMB : '#3a5576'; k.style.transform = on ? `translateY(${kw * 0.06}px)` : ''; }); };
    return it;
  }

  // the hacker's workstation (no face: desk, laptop, headset, hands)
  function workstation(scr, scrBg = '#0f1a2b') {
    const [DW, DH] = BX(...P([92, 88], [94, 72]));
    const dsk = put(`<div style="width:${DW}px;height:${DH}px;border-radius:${DH * 0.04}px;background:linear-gradient(180deg,#141e2d,#0c121c)"></div>`, P([50, 50], [50, 40]));
    const [LW, LH] = BX(...P([58, 62], [92, 34]), 1.45);
    const lap = put(laptop(LW, LH, scr, { case: '#1b2533', base: '#273346', scr: scrBg }), P([38, 42], [50, 28]));
    const [HW, HH] = BX(...P([24, 38], [45, 20]), 1);
    const hs = put(headsetSvg(HW, HH), P([80, 36], [50, 58]));
    const hn = K.portrait ? null : put(handsSvg(LW * 0.6, LW * 0.18), [38, 82]);
    return { dsk, lap, hs, hn, LW, LH, list: [dsk, lap, hs, ...(hn ? [hn] : [])] };
  }
  const WSCAP = P([81, 70], [50, 80]), WSW = P(30, 88);

  // =====================================================================  THE NUMBER  open1-open5
  bg(0, 'win1');
  const prXY = P([50, 40], [50, 36]), prB = P([76, 63], [94, 54]), figXY = P([50, 86], [50, 78]);
  const prof = o => { const [W, H] = BX(...prB); return put(profile(W, H, o), prXY); };
  const p1 = prof({}), f130 = fig('130', 'accounts', TXT, figXY);
  shot(S('open1') - 0.5, [p1, f130]);
  const p1t = prof({ taken: 1 });
  shot(F('open2', 0.3), [p1t, f130]);
  const f45 = fig('45', 'accounts', RED, figXY);
  const hues = ['#3b5573', '#5a4a7a', '#2f5d5a'];
  const pp = hues.map(h => prof({ post: 1, hue: h, taken: 1 }));
  shot(S('open3') - 0.1, [pp[0], f45]); shot(F('open3', 0.4), [pp[1], f45]); shot(F('open3', 0.72), [pp[2], f45]);
  const telXY = P([50, 44], [50, 40]), telB = P([30, 76], [84, 66]);
  const tel0 = phoneIt(scrIncoming(), telXY, telB);
  const ring0 = rings(tel0, F('open4', 0.62), E('open5') + 1.5);
  shot(F('open4', 0.58), [tel0, ring0], { d: 0.12 });
  const story = cap('A TRUE STORY', P([50, 91], [50, 84]), { c: AMB, size: P(54, 70) });
  add(S('open5'), story);

  // =====================================================================  WORKING FROM HOME  place1-place3
  const lapDoc = lapIt(scrDoc(0));
  const c1 = bcap('Summer 2020 · working from home');
  bg(S('place1') - 0.8, 'desk1');
  shot(S('place1') - 0.6, [lapDoc, c1]);
  const c2 = bcap('VPN: a secure link to the company');
  swap(S('place2'), c1, c2);
  // the phone frame crops to the laptop screen so "VPN disconnected" fits (Gemini fix 7)
  const scrBox = P([76, 72], [94, 52]), scrXY = P([50, 44], [50, 42]);
  const vpn = (st) => K.portrait ? winIt(scrDoc(st), scrXY, scrBox) : lapIt(scrDoc(st));
  const lapOff = vpn(1), lapRe = vpn(2), lapOff2 = vpn(1);
  const c3 = bcap('The link often breaks', RED);
  shot(F('place2', 0.55), [lapOff, c3]);
  cut(F('place2', 0.74), lapRe); cut(F('place2', 0.88), lapOff2);
  // the IT help desk: the colleague at his desk (right half of sc04)
  const HD = [P({ zm: 2, fx: 0.78, fy: 0.32 }, { zm: 1.1, fx: 0.78, fy: 0.5 }), P({ zm: 2.08, fx: 0.78, fy: 0.3 }, { zm: 1.16, fx: 0.78, fy: 0.46 })];
  main(S('place3') - 0.2, '04', HD[0], HD[1], dur('place3') + 0.5);
  shot(S('place3') + 0.2, [pc(`<span style="color:${AMB}">IT help desk:</span> fixes computer problems`)]);

  // =====================================================================  THE PHONE RINGS  call1-call4  (sc01: the employee answers, happy)
  main(S('call1') - 0.5, '01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.07, fx: 0.42, fy: 0.45 }), E('call4') - S('call1') + 0.5);
  shot(S('call1') - 0.3, [pc('14 July 2020, afternoon', AMB)]);
  shot(S('call2') - 0.1, [pc('A caller says:')]);
  shot(S('call3') + 0.2, [pc('“Hello. I am from the IT help desk.”', AMB)]);
  const vc = winIt(scrDoc(1), PCXY, P([36, 50], [94, 28]));
  shot(F('call3', 0.58), [vc, pc('A real VPN problem', RED)]);
  const [BW, BH] = BX(...P([36, 50], [90, 26]), 1.55);
  const bdg = put(badge(BW, BH), PCXY);
  shot(S('call4') - 0.1, [bdg, pc('Knows your details')]);

  // =====================================================================  THE SIGN-IN PAGE  page1-page4
  const SIGNXY = P([50, 45], [50, 44]), SIGNB = P([78, 74], [94, 62]), SIGNCAP = P([50, 91], [50, 84]);
  bg(S('page1') - 0.1, 'desk2');
  const sPage = winIt(scrSignin, SIGNXY, SIGNB);
  shot(S('page1') + 0.3, [sPage]);
  const cFake = cap("Not the company's website", SIGNCAP, { c: RED });
  add(F('page2', 0.6), cFake);
  bg(S('page3') - 0.1, 'win2');
  const dA = desk('#2f4560', 'The employee types'), dB = desk('#0d141e', 'The caller types the same');
  shot(S('page3') + 0.2, [dA]);
  to(dA, S('page3') + 0.6, dur('page3') * 0.9, { n: 9 }, 'linear'); to(dB, S('page3') + 0.6, dur('page3') * 0.9, { n: 9 }, 'linear');
  // one desk at a time: cuts between the two desks (not a split screen)
  { let t = F('page3', 0.4), b = true; while (t < E('page3') - 0.3) { set(dB, t, { o: b ? 1 : 0 }); set(dA, t, { o: b ? 0 : 1 }); b = !b; t += 0.85; }
    set(dA, E('page3') - 0.3, { o: 0 }); set(dB, E('page3') - 0.3, { o: 1 }); cur = [dB]; }
  // sc02: the employee looks at her phone. Laptop: the approval phone beside her. Phone: the picture first, then the approval phone over a dimmed crop
  const approve = (t, a, b, len) => {
    const R = K.portrait ? rig(SIDE) : rig(RIGXY, RIGB);
    main(t - 0.4, '02', a, b, len);
    if (K.portrait) { shot(t, []); bg(t + 2, 'desk2'); add(t + 2, R.ph); add(t + 2, R.th); }
    else shot(t, [R.ph, R.th]);
    return R;
  };
  const R1 = approve(S('page4') - 0.15, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.47, fy: 0.5 }), P({ zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.06, fx: 0.47, fy: 0.48 }), E('turn') - S('page4') + 2);
  to(R1.th, F('page4', P(0.25, 0.45)), E('page4') - F('page4', P(0.25, 0.45)) + 0.6, R1.near, 'out');
  const c2nd = rc('The second check', AMB);
  add(F('page4', 0.6), c2nd);
  // YOUR TURN: the thumb stops just short of Approve; nothing else moves
  drop(S('turn') - 0.1, c2nd);

  // =====================================================================  TWO DAYS  act1-act7
  const callee = (n, i) => {
    const p = personIt(n, P([30, 50], [50, 38]), P([42, 84], [92, 58]));
    const ph = phoneIt(scrIncoming(''), P([50, 66], [80, 60]), P([12, 40], [26, 22]));
    return [p, ph];
  };
  const cSev = cap('Several employees got calls', P([75, 50], [50, 84]), { w: P(42, 88), size: P(64, 70) });
  bg(S('act1') - 0.6, 'win1');
  const pe = [[2, 0], [4, 1], [6, 2]].map(([n, i]) => callee(n, i));
  pe.forEach(([p, ph], i) => { const t = F('act1', i / 3) - (i ? 0 : 0.3); shot(t, [p, ph, cSev]); [3, -3, 3, -3, 3, -3, 0].forEach((r, j) => to(ph, t + 0.3 + j * 0.08, 0.08, { r }, 'linear')); });
  const p5 = personIt(5, P([30, 50], [50, 38]), P([42, 84], [92, 58]));
  const cRep = scap('Some reported the call', MINT);
  shot(S('act2'), [p5, cRep]);
  const R2 = approve(F('act2', 0.4), P({ zm: 1.12, fx: 0.42, fy: 0.42 }, { zm: 1.04, fx: 0.47, fy: 0.5 }), P({ zm: 1.18, fx: 0.42, fy: 0.42 }, { zm: 1.08, fx: 0.47, fy: 0.48 }), dur('act2') * 0.6 + 0.5);
  set(R2.th, 0, R2.near);
  add(F('act2', 0.4) + 0.3, rc('Some approved', RED));
  pressAt(R2, F('act2', P(0.8, 0.85)));
  bg(E('act2') - 0.4, 'shelf3');
  const hk1 = workstation(scrGranted);
  shot(E('act2') - 0.2, [hk1.dsk, hk1.lap, hk1.hs, ...(hk1.hn ? [hk1.hn] : [])]);
  const cIn = cap('Inside the company', WSCAP, { w: WSW });
  add(S('act3') + 0.5, cIn);
  // one account-management card (Gemini fix 4)
  const acct = winIt(scrAcct);
  const cNext = bcap('The next day', AMB);
  shot(F('act3', 0.55), [acct, cNext]);
  const cChg = bcap("Can change any account's email and password", RED);
  swap(S('act4'), cNext, cChg);
  const cDay = bcap('15 July, afternoon', AMB);
  bg(S('act5') - 0.4, 'win2');
  const pf = ['Digital money company', 'Public figure', 'Business'].map((l, i) => prof({ label: l, hue: hues[i] }));
  shot(S('act5') - 0.1, [pf[0], cDay]); shot(F('act5', 0.66), [pf[1], cDay]); shot(F('act5', 0.86), [pf[2]]);
  const pfPost = prof({ label: 'Business', hue: hues[2], post: 1, taken: 1 });
  const cBtc = bcap('Bitcoin: a kind of digital money', AMB);
  shot(S('act6') + 0.6, [pfPost]); add(F('act6', 0.45), cBtc);
  const cMil = bcap('Millions of people', RED);
  const dv1 = phoneIt(scrPost, P([50, 44], [50, 40]), P([30, 78], [84, 66]));
  const dv2 = lapIt(scrPost, {}, P([50, 44], [50, 42]), P([70, 72], [94, 40]));
  const [TW, TH] = BX(...P([62, 72], [92, 64]), P(1.4, 0.75));
  const dv3 = put(device(TW, TH, scrPost, { pad: 0.05 }), P([50, 44], [50, 40]));
  shot(S('act7') - 0.3, [dv1, cMil]); shot(F('act7', 0.38), [dv2, cMil]); shot(F('act7', 0.75), [dv3, cMil]);

  // =====================================================================  THE TRUTH  rev1-rev3
  // sc03: the man behind the call, friendly and persuasive; his page and his sign-in sit beside him as cards
  main(S('rev1') - 0.4, '03', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.08, fx: 0.45, fy: 0.45 }, { zm: 1.06, fx: 0.42, fy: 0.46 }), E('rev3') - S('rev1') + 0.5);
  shot(S('rev1') - 0.1, [pc('But the caller was never the IT help desk', RED)]);
  const RCB = P([38, 60], [90, 38]), RCXY = P([75, 44], [50, 64]);
  const pgW = winIt(scrSignin, RCXY, RCB), sesW = winIt(scrSession, RCXY, RCB);
  shot(S('rev2') - 0.1, [pgW, pc(P('The page was theirs', 'Their page'), RED)]);
  shot(F('rev2', 0.5), [sesW, pc(P('The approval: their sign-in', 'Their sign-in'), RED)]);
  shot(S('rev3') - 0.1, [pc('Only a phone, a fake page and a believable story', AMB)]);

  // =====================================================================  HOW IT ENDED  end1-end6
  const m1 = monIt(scrAlert('Suspicious call reported', AMB)), m2 = monIt(scrAlert('Unusual sign-in reported', AMB));
  const m3 = monIt(scrAlert('Accounts taken over', RED)), m4 = monIt(scrAlert('Hackers pushed out', MINT, '✓'));
  const cMorn = bcap('That morning', AMB), cHours = bcap('It took hours', RED);
  bg(S('end1') - 0.6, 'plant3'); bg(S('end3') - 0.6, 'desk1'); bg(S('end5') - 0.6, 'win1');
  shot(S('end1') - 0.3, [m1, cMorn]); shot(F('end1', 0.24), [m2, cMorn]); shot(F('end1', 0.5), [m3, cHours]); shot(F('end1', 0.86), [m4, cHours]);
  const tw1 = winIt(scrTornado(0), BIG, P([82, 74], [94, 60])), tw2 = winIt(scrTornado(1), BIG, P([82, 74], [94, 60]));
  const cStop = bcap('Many accounts stopped from posting'), cCant = bcap('Cannot publish', RED);
  shot(S('end2') - 0.2, [tw1, cStop]); shot(F('end2', 0.55), [tw2, cCant]);
  const rcB = P([40, 84], [90, 58]), rcXY = P([28, 50], [50, 40]);
  const rcp = (st) => { const [W, H] = BX(...rcB, 0.92); return put(receipt(W, H, st), rcXY); };
  const r0 = rcp(0), f118 = cap('$118,000 stolen', SCAP, { c: RED, size: P(76, 100), w: SCW });
  shot(S('end3') - 0.2, [r0]); add(F('end3', 0.45), f118);
  const rb = [rcp(1), rcp(1), rcp(1)];
  const f6k = cap('About 6,000 payments blocked', SCAP, { c: MINT, size: P(60, 80), w: SCW });
  const f1m = cap('Worth over $1 million', SCAP, { c: MINT, size: P(60, 80), w: SCW });
  shot(S('end4') - 0.1, [rb[0], f6k]); shot(F('end4', 0.2), [rb[1], f6k]); shot(F('end4', 0.4), [rb[2], f6k]);
  swap(F('end4', 0.62), f6k, f1m);
  const [DW2, DH2] = BX(...PAPB, P(0.85, 0.8));
  const d1 = put(docMain(DW2, DH2, 0), PAPXY), d2 = put(docMain(DW2, DH2, 1), PAPXY), d3 = put(docFind(DW2, DH2), PAPXY);
  const cGov = scap("Asked by New York's Governor"), cOct = scap('Out in October 2020', AMB);
  shot(S('end5') - 0.2, [d1, cGov]); shot(F('end5', 0.66), [d2, cOct]);
  const cWfh = scap('When staff began working from home');
  shot(S('end6'), [d3]); add(F('end6', 0.5), cWfh);

  // =====================================================================  THE TRICK  trick1-trick3
  bg(S('trick1') - 0.6, 'desk2');
  const t1l = lapIt(scrDoc(1), {}, P([36, 44], [50, 28]), P([58, 66], [94, 30]));
  const t1p = phoneIt(scrIncoming(''), P([82, 48], [50, 60]), P([22, 72], [60, 30]));
  const cNorm = cap('Sounds like normal help', P([50, 91], [50, 84]), { c: AMB });
  shot(S('trick1') - 0.2, [t1l, t1p, cNorm]);
  // many homes, one broken link each: the laptop over three different crops
  const homes = [0, 1, 2].map(() => lapIt(scrDoc(1)));
  const cVn = bcap('VPN calls were normal');
  ['desk1', 'winB', 'win2'].forEach((k, i) => { const t = F('trick2', i * 0.2) - (i ? 0 : 0.1); bg(t - 0.3, k, 0.3); shot(t, [homes[i], cVn]); });
  main(F('trick2', 0.6) - 0.3, '04', P({ zm: 2.1, fx: 0.78, fy: 0.3 }, { zm: 1.2, fx: 0.78, fy: 0.46 }), P({ zm: 2, fx: 0.78, fy: 0.33 }, { zm: 1.12, fx: 0.78, fy: 0.5 }), dur('trick2') * 0.4 + 0.5);
  shot(F('trick2', 0.6), [pc('So a help desk call did not seem strange')]);
  const R3 = approve(S('trick3') - 0.1, P({ zm: 1.15, fx: 0.46, fy: 0.42 }, { zm: 1.1, fx: 0.47, fy: 0.45 }), P({ zm: 1.2, fx: 0.45, fy: 0.42 }, { zm: 1.14, fx: 0.47, fy: 0.45 }), dur('trick3') * 0.72);
  set(R3.th, 0, R3.near);
  add(S('trick3') + 0.2, rc('Your password, your approval', AMB));
  pressAt(R3, F('trick3', P(0.45, 0.5)));
  bg(F('trick3', 0.72) - 0.3, 'shelf3');
  const hk2 = workstation(scrGranted), cTheirs = cap('Their sign-in', WSCAP, { c: RED, w: WSW });
  shot(F('trick3', 0.72), [...hk2.list, cTheirs]);

  // =====================================================================  ONE CALL BACK  back1-back6 (imagined)
  bg(S('back1') - 0.6, 'desk1');
  const bl = vpn(1), cIm = bcap('Imagine: that afternoon again', AMB);
  shot(S('back1') - 0.3, [bl, cIm]);
  // sc01 again: the same call; the phone sits beside her (laptop) or below her face (phone)
  main(S('back2') - 0.5, '01', P({ zm: 1.04, fx: 0.47, fy: 0.48 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.1, fx: 0.45, fy: 0.45 }, { zm: 1.06, fx: 0.42, fy: 0.46 }), E('back3') - S('back2'));
  const PHXY = P([77, 46], [50, 66]), PHB2 = P([24, 76], [44, 34]);
  const btel = phoneIt(scrIncoming(P('Incoming call', '')), PHXY, PHB2), bring = rings(btel, S('back2') + 0.2, E('back2'));
  shot(S('back2') - 0.1, [btel, bring, pc('The same call, the same request')]);
  const btel2 = phoneIt(scrOnCallT(P('On a call', '')), PHXY, PHB2);
  shot(S('back3') - 0.1, [btel2, pc('“I will call you back.”', MINT)]);
  to(btel2, F('back3', 0.3), 0.5, { dv: -0.4, r: -10 });
  bg(F('back3', 0.5) - 0.3, 'win1', 0.3);
  const ct1 = winIt(scrContacts(1)), ct2 = winIt(scrContacts(2)), cUsual = bcap('The usual number', MINT);
  shot(F('back3', 0.5), [ct1, cUsual]); cut(F('back3', 0.85), ct2);
  // sc04: the call back. She asks, the real help desk answers (the phone pans from her to him)
  const s04 = main(S('back4') - 0.4, '04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.25, fy: 0.5 }), P({ zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1.04, fx: 0.25, fy: 0.46 }), P(E('back5') - S('back4') + 0.4, S('back5') - S('back4')));
  if (K.portrait) move(s04, S('back5') - 0.4, 1.0, { fx: 0.78 });
  const cQ = pc('“Did you just call me about my VPN?”'), cNo = pc('“No. We did not call you.”', MINT);
  shot(S('back4') - 0.1, [cQ]); swap(S('back5') - 0.1, cQ, cNo);
  bg(S('back6') - 0.4, 'desk1');
  const bdoc = lapIt(scrDoc(0)), bsign = winIt(scrSignin, LAPXY, P([50, 46], [90, 40]));
  const cOne1 = bcap('One call back', AMB);
  shot(S('back6') - 0.1, [bdoc, bsign, cOne1]);
  to(bsign, S('back6') + 0.5, 0.5, { s: 0.2, o: 0 }, 'in');

  // =====================================================================  THE IDEA BEHIND IT  idea1-idea14
  bg(S('idea1') - 0.6, 'win1');
  const iTel = phoneIt(scrIncoming(), MIDP, P([30, 76], [84, 66]));
  shot(S('idea1') - 0.3, [iTel]);
  fadeIn(iTel, S('idea1') - 0.3, 0.8, { scale: 0.85 });
  const iTel2 = phoneIt(scrIncoming(), SIDE);
  const cVish0 = cap('Vishing', SCAP, { c: AMB, size: P(84, 110), w: SCW });
  shot(S('idea2') + 0.6, [iTel2, cVish0]);
  const em = monIt(scrEmail), cPh = bcap('Phishing: by email');
  shot(F('idea2', 0.3), [em, cPh]);
  const iTel3 = phoneIt(scrOnCall, SIDE), cVv = scap('Vishing: by voice', AMB);
  shot(F('idea2', 0.62), [iTel3, cVv]);
  bg(S('idea3') - 0.4, 'shelf3');
  const [HW2, HH2] = BX(...P([32, 72], [86, 56]), 1);
  const hs2 = put(headsetSvg(HW2, HH2), SIDE), cPre = scap('Pretends to be from your company', RED);
  shot(S('idea3'), [hs2, cPre]);
  const R4 = rig(SIDE); set(R4.th, 0, R4.near);
  const cPw = scap('To get your password and your approval', RED);
  shot(F('idea3', 0.55), [R4.ph, R4.th, cPw]);
  // one in three: three big phones, one lit coral (Gemini fix 5)
  bg(S('idea5') - 0.6, 'desk2');
  const PB3 = P([20, 64], [30, 58]), px3 = P([[27, 40], [50, 40], [73, 40]], [[18, 40], [50, 40], [82, 40]]);
  const tri = px3.map(xy => phoneIt(scrIncoming(''), xy, PB3));
  const triRed = phoneIt((sw, sh) => `<div style="position:absolute;inset:0;background:${RED}"></div><div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:${sw * 0.5}px;height:${sw * 0.5}px;border-radius:50%;background:#fff;display:grid;place-items:center">${handset(sw * 0.28, RED)}</div>`, px3[1], PB3);
  const cSer = cap('Serious cyber problems, January to July 2020', P([50, 86], [50, 80]), { w: P(90, 88) });
  shot(S('idea5') - 0.2, [...tri, cSer]);
  const f13 = fig('1 in 3', 'phishing or vishing', RED, P([50, 86], [50, 80]));
  shot(S('idea5b') - 0.1, [tri[0], triRed, tri[2], f13]);
  drop(S('idea6'), f13);
  // the four steps as one 3-beat loop: call, fake page, approval (Gemini fix 6)
  bg(S('idea7') - 0.6, 'win2');
  const lTel = phoneIt(scrIncoming(), SIDE), lTelR = rings(lTel, S('idea7') + 0.2, E('idea7'));
  const cIT2 = scap('“IT help desk”, about a real problem', AMB);
  shot(S('idea7') - 0.2, [lTel, lTelR, cIT2]);
  const lPage = winIt(scrSignin, SIGNXY, SIGNB), cReal = cap('Looks real', SIGNCAP, { c: RED });
  shot(S('idea8') - 0.1, [lPage, cReal]);
  const R5 = rig(SIDE); set(R5.th, 0, R5.near);
  const cType = scap('Your password, then your approval', AMB);
  shot(S('idea9') - 0.1, [R5.ph, R5.th, cType]);
  pressAt(R5, F('idea9', 0.7));
  const cInn = scap('The hackers are in', RED);
  swap(S('idea10'), cType, cInn);
  // warning signs on the same three objects
  bg(S('idea11') - 0.6, 'plant3');
  const wTel = phoneIt(scrIncoming(), SIDE), wRing = rings(wTel, S('idea11'), F('idea11', 0.5));
  const cUn = scap('A call you did not ask for', RED);
  shot(S('idea11') - 0.2, [wTel, wRing, cUn]);
  const wPage = winIt(scrSignin, SIGNXY, SIGNB), cSi = cap('A page to sign in on', SIGNCAP, { c: RED });
  shot(F('idea11', 0.58), [wPage, cSi]);
  const wR = rig(SIDE); set(wR.th, 0, wR.near);
  const cNs = scap('You did not start this', RED);
  shot(S('idea11b') - 0.1, [wR.ph, wR.th, cNs]);
  // idea12: no policy box: the call itself, with the rule beside it
  bg(S('idea12') - 0.4, 'desk1');
  const pTel = phoneIt(scrIncoming('IT help desk'), SIDE);
  const cNever = cap('“We will never ask for your password by phone.”', SCAP, { c: MINT, w: SCW });
  shot(S('idea12') - 0.1, [pTel, cNever]);
  bg(S('idea13') - 0.4, 'winB');
  const hTel = phoneIt(scrOnCall, SIDE), cHang = scap('Hang up', MINT);
  shot(S('idea13') - 0.1, [hTel, cHang]);
  to(hTel, S('idea13') + 0.4, 0.6, { dv: -0.4, r: -10 });
  const ic1 = winIt(scrContacts(1)), ic2 = winIt(scrContacts(2)), cYour = bcap('Call the help desk yourself', MINT);
  shot(F('idea13', 0.34), [ic1, cYour]); cut(F('idea13', 0.8), ic2);
  const rp1 = winIt(scrReport(0)), rp2 = winIt(scrReport(1)), cRp = bcap('Report the call', MINT), cHelp = bcap('Reports helped Twitter notice', MINT);
  shot(S('idea14') - 0.1, [rp1, cRp]); cut(F('idea14', 0.35), rp2); swap(F('idea14', 0.45), cRp, cHelp);

  // =====================================================================  REMEMBER  close1-close3 (three physical actions, one at a time)
  bg(S('close1') - 0.6, 'shelf3');
  const [HW3, HH3] = BX(...P([32, 72], [86, 56]), 1);
  const hs3 = put(headsetSvg(HW3, HH3), SIDE), cVoice = scap('A voice can say “help desk”');
  shot(S('close1') - 0.3, [hs3, cVoice]);
  const kTel = phoneIt(scrIncoming('IT help desk'), SIDE), cMay = scap('It may not be', RED);
  shot(F('close1', 0.6), [kTel, cMay]);
  bg(S('close2') - 0.2, 'desk2');
  const kTel2 = phoneIt(scrOnCall, SIDE), cHang2 = scap('Hang up', MINT);
  shot(S('close2') + 0.2, [kTel2, cHang2]);
  to(kTel2, F('close2', 0.35), 0.6, { dv: -0.4, r: -10 });
  const kc = winIt(scrContacts(0)), cKnown = bcap('Call back on a number you know', MINT);
  shot(F('close2', 0.62), [kc, cKnown]);
  bg(S('close3') - 0.7, 'win1');
  const dc = dur('close3');
  const fd = phoneIt(() => '', MIDP, P([30, 76], [84, 66]), { backside: 1 }), wStop = cap('Stop.', P([50, 91], [50, 84]), { c: RED, size: P(60, 84) });
  const fdTel = phoneIt(scrIncoming(), MIDP, P([30, 76], [84, 66]));
  shot(S('close3') - 0.5, [fdTel]);
  shot(S('close3') - 0.05, [fd, wStop], { d: 0.25 });
  const kc2 = winIt(scrContacts(2)), wCheck = bcap('Check another way.', AMB);
  shot(S('close3') + dc * 0.3, [kc2, wCheck], { d: 0.25 });
  const fr = winIt(scrReport(0)), fr2 = winIt(scrReport(1)), wTell = bcap('Tell someone.', MINT);
  shot(S('close3') + dc * 0.64, [fr, wTell], { d: 0.25 });
  cut(S('close3') + dc * 0.64 + 0.5, fr2);
}
