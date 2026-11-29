// fake-cases-2023 "The Cases That Did Not Exist". Design: lessons/fake-cases-2023/designB-chatgpt.md + designB-gemini-fixes.md.
// One big literal object per beat (filing, AI answer surface, legal search page, court desk, microphone, envelope), each replacing the last.
// People: cast pictures only (p1 researching lawyer, p4 signing lawyer, p6 office clerk). Judge and passenger: objects only, never faces.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1629', PAPER = '#F2EBDD', UI = '#20334A', GOLD = '#C9A76A', RED = '#E07171', MINT = '#68C6B5', WOOD = '#79543B',
    METAL = '#8D9BAA', TXT = '#F1F5F9', INK = '#1d2a40', NAVY = '#22365a', GREY = '#5b6b80';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, centre x/y from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h, asp) => { let W = w / 100 * VW * U, H = h / 100 * VH * U; if (asp) { if (W / H > asp) W = H * asp; else H = W / asp; } return [Math.round(W), Math.round(H)]; };
  let zc = 20;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(52, 88), OT = P(34, 60), MAC = P(66, 116);     // caption 6%+, object text 4%+, macro text 8%+ of frame height
  const MAIN = P([86, 72], [92, 72]), MXY = P([50, 58], [50, 61]);
  const CXY = P([50, 12], [50, 11]);
  const cap = (s, c = TXT, o = {}) => put(`<div style="width:${(o.w || P(92, 94)) / 100 * VW * U}px;text-align:center;white-space:normal">${o.pre ? tx(o.pre, OT, GOLD, 700, 'margin-bottom:6px') : ''}${tx(s, o.size || CAP, c)}</div>`, o.xy || CXY);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixC = (a, b, m) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * m)).join(',')})`; };

  // ------------------------------------------------------------ shots: the old object leaves (0.2 s), then the new one comes in
  let cur = [];
  function shot(t, list, { d = 0.3, scale = 0.97 } = {}) {
    for (const it of cur) if (!list.includes(it)) fadeOut(it, t, 0.2);
    for (const it of list) if (!cur.includes(it)) fadeIn(it, t + 0.2, d, scale ? { scale } : {});
    cur = list;
  }
  const add = (t, it) => { if (!cur.includes(it)) { fadeIn(it, t, 0.3, { scale: 0.97 }); cur = [...cur, it]; } return it; };
  const drop = (t, it) => { fadeOut(it, t, 0.2); cur = cur.filter(x => x !== it); };
  const swap = (t, a, b) => { drop(t, a); add(t + 0.22, b); };

  // ------------------------------------------------------------ ink strokes (unimportant text) with gold references inside the lines
  function rows(n, lh, col, { refAt = [], para = 5, refW = 0.34, cls = '' } = {}) {
    let seed = 17, s = '';
    const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const end = i % para === para - 1, k = refAt.indexOf(i);
      const segs = []; const m = 2 + Math.floor(R() * 3);
      for (let j = 0; j < m; j++) segs.push(`<i style="flex:${0.6 + R()};height:${lh * 0.3}px;border-radius:${lh}px;background:${col}"></i>`);
      if (k >= 0) segs.splice(1, 0, `<b class="ref" data-i="${k}" style="flex:0 0 ${refW * 100}%;height:${lh * 0.62}px;border-radius:${lh * 0.16}px;background:${GOLD}"></b>`);
      s += `<div class="${cls}" style="display:flex;align-items:center;gap:${lh * 0.3}px;height:${lh}px;width:${end ? 55 + R() * 25 : 100}%">${segs.join('')}</div>`;
      if (end) s += `<div style="height:${lh * 0.45}px"></div>`;
    }
    return s;
  }
  const nRows = (avail, lh, para = 5) => Math.max(2, Math.floor(avail / (lh * (1 + 0.45 / para))));
  const sigSvg = (w, h, col = NAVY, sw = 3) => `<svg width="${w}" height="${h}" viewBox="0 0 200 50" preserveAspectRatio="none" style="display:block"><path class="sigp" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" d="M5 38 C20 6 30 8 34 30 S48 46 56 22 S70 6 76 30 S96 42 104 26 C112 12 120 36 132 28 S160 18 194 30" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"/></svg>`;

  // the legal filing (also the office document): title, paragraphs with six gold references, signature line
  function paperHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.06, f = OT * 1.12, lh = Math.max(OT * 0.62, H * 0.045);
    const titleH = f * 1.3 + p * 0.5, sigH = o.sig === false ? 0 : OT * 2.3;
    const bigH = o.big ? OT * (o.bigSize || 1.8) * 1.25 * (o.bigLines || 1) + p : 0;
    const n = nRows(H - 2 * p - titleH - sigH - bigH - p * 0.3, lh);
    const nref = o.nref ?? 6, refAt = Array.from({ length: nref }, (_, k) => Math.min(n - 1, Math.round((k + 0.5) * n / nref)));
    let body = rows(n, lh, o.ink || '#cfc6b3', { refAt, refW: P(0.3, 0.4) });
    if (o.insert) {                                                   // generated paragraphs pasted into the paper (slate blocks)
      const m = Math.max(2, Math.floor(n * 0.34));
      body = rows(Math.floor((n - m) / 2), lh, '#cfc6b3', {}) + `<div class="gone" style="background:${UI};border-radius:${lh * 0.3}px;padding:${lh * 0.35}px ${lh * 0.5}px;margin:${lh * 0.2}px 0">${rows(m, lh * 0.9, '#c9d3e0', { refAt: [1], refW: 0.36 })}</div>` + rows(Math.floor((n - m) / 2), lh, '#cfc6b3', {});
    }
    const big = o.big ? `<div style="margin:${p * 0.3}px 0 ${p * 0.5}px;padding:${OT * 0.3}px ${OT * 0.5}px;border-left:${OT * 0.22}px solid ${o.bigCol || NAVY};background:rgba(255,255,255,.45)">${tx(o.big, OT * (o.bigSize || 1.8), o.bigCol || NAVY, 800)}</div>` : '';
    const sig = sigH ? `<div style="position:absolute;left:${p}px;right:${p}px;bottom:${p * 0.8}px;height:${sigH}px;display:flex;align-items:flex-end;gap:${OT * 0.5}px">${tx('Signature', OT, '#53657d', 700)}
      <div style="flex:1;position:relative;height:${sigH}px;border-bottom:${Math.max(3, OT * 0.07)}px solid #53657d">${o.noSigPath ? '' : `<div style="position:absolute;left:4%;right:10%;bottom:${OT * 0.15}px">${sigSvg('100%', sigH * 0.85)}</div>`}</div></div>` : '';
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${PAPER};border-radius:${Math.min(W, H) * 0.02}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">
      <div style="display:flex;align-items:center;gap:${f * 0.5}px;border-bottom:${Math.max(3, f * 0.08)}px solid ${NAVY};padding-bottom:${p * 0.3}px;margin-bottom:${p * 0.3}px">${o.seal ? `<div style="flex:none;width:${f * 1.1}px;height:${f * 1.1}px;border-radius:50%;border:${f * 0.12}px solid ${NAVY}"></div>` : ''}<div class="hd">${tx(o.title || 'Court filing', f, NAVY, 800)}</div>${o.title2 ? `<div class="hd2" style="opacity:0;position:absolute">${tx(o.title2, f, NAVY, 800)}</div>` : ''}</div>
      ${big}${body}${sig}</div>`;
  }

  // the AI answer surface: one field with the request, the written answer below (no bubbles, no avatars)
  function aiHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.06, f = o.f || OT, lh = Math.max(OT * 0.6, H * 0.05);
    const field = o.noPrompt ? '' : `<div style="display:flex;align-items:center;gap:${f * 0.5}px;background:#2c4462;border:${Math.max(2, f * 0.06)}px solid #3d5a7e;border-radius:${f * 0.35}px;padding:${f * 0.45}px ${f * 0.6}px;min-height:${f * 1.25}px">
      <div style="flex:1">${tx(`<span class="qt" data-s="${o.prompt || ''}"></span><span class="crt" style="color:${GOLD}">|</span>`, f, TXT, 700)}</div>
      <div style="flex:none;width:${f * 1.3}px;height:${f * 1.3}px;border-radius:50%;background:${GOLD};display:grid;place-items:center">${tx('↑', f * 0.9, INK, 800)}</div></div>`;
    const lead = o.lead ? `<div class="lead" style="transform-origin:0 50%;margin:${p * 0.5}px 0 ${p * 0.3}px">${tx(o.lead, OT, TXT, 700)}</div>` : '';
    let ans;
    if (o.yes) ans = `<div class="res" style="margin-top:${p * 0.6}px">${tx(o.yes, f * 1.6, TXT, 800)}</div>`;
    else {
      const used = (o.noPrompt ? 0 : f * 2.4) + (o.lead ? OT * 1.6 + p : 0);
      ans = `<div style="margin-top:${p * 0.5}px">${rows(nRows(H - 2 * p - used, lh), lh, '#9fb0c4', { refAt: o.refAt || [2, 7, 12], cls: 'ar', refW: P(0.3, 0.42) })}</div>`;
    }
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.035}px;box-shadow:0 18px 50px rgba(0,0,0,.5),inset 0 0 0 3px #2f4664;overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">${field}${lead}${ans}</div>`;
  }

  // an independent search page: title band, query field, one result in the middle
  const lens = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><circle cx="17" cy="17" r="11" fill="none" stroke="${c}" stroke-width="4.5"/><path d="M25 25 L36 36" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
  function srchHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.06, f = OT, band = f * 2.1;
    const bg = o.bg || '#E9EEF4', bandC = o.band || UI;
    const res = o.result ?? 'No matching case', rc = o.rc || RED;
    const below = o.ink ? `<div style="position:absolute;left:${p}px;right:${p}px;bottom:${p}px;height:${H * 0.2}px;overflow:hidden">${rows(nRows(H * 0.2, f * 0.7), f * 0.7, '#cfc6b3')}</div>` : '';
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${bg};border-radius:${Math.min(W, H) * 0.035}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal">
      <div style="height:${band}px;background:${bandC};display:flex;align-items:center;padding:0 ${p}px">${tx(o.title || 'Legal research', f, TXT, 800)}</div>
      <div style="margin:${p * 0.8}px ${p}px 0;display:flex;align-items:center;gap:${f * 0.4}px;background:#fff;border:${Math.max(3, f * 0.08)}px solid #9fb0c4;border-radius:${f * 0.3}px;padding:${f * 0.4}px ${f * 0.5}px">
        <div style="flex:1;min-height:${f * 1.2}px">${tx(`<span class="qt" data-s="${o.query || 'Case name · Case no.'}"></span><span class="crt" style="color:#3b5f8a">|</span>`, f, INK, 700)}</div>
        <div style="flex:none;width:${f * 1.5}px;height:${f * 1.5}px;border-radius:${f * 0.25}px;background:#3b5f8a;display:grid;place-items:center">${lens(f, '#fff')}</div></div>
      <div class="res" style="position:absolute;left:${p}px;right:${p}px;top:${band + f * 2.6 + p * 1.2}px;bottom:${o.ink ? H * 0.2 + p * 1.5 : p}px;border:${Math.max(3, f * 0.08)}px dashed #b8c6d8;border-radius:${f * 0.4}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${f * 0.4}px;text-align:center">
        ${lens(Math.min(W, H) * 0.2, '#b8c6d8')}${tx(res, f * 1.35, rc, 800)}</div>${below}</div>`;
  }

  // close-up of one part of a paper: a few lines, then the big words, then a few lines
  function zoomHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.07, lh = OT * 1.1, col = o.dark ? '#9fb0c4' : '#cfc6b3';
    const mid = o.chip ? `<span class="ref" data-i="2" style="display:inline-block;background:${GOLD};border-radius:${OT * 0.25}px;padding:${OT * 0.25}px ${OT * 0.5}px">${tx(o.chip, o.size || OT * 1.5, INK, 800)}</span>`
      : tx(o.big, o.size || OT * 2.4, o.bigCol || NAVY, 800);
    const k = Math.max(1, Math.floor((H - 2 * p - (o.size || OT * 2) * 3) / 2 / lh));
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${o.dark ? UI : PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>${rows(k, lh, col, { para: 99 })}</div><div style="text-align:center;padding:${OT * 0.4}px 0">${mid}</div><div>${rows(k, lh, col, { para: 99 })}</div></div>`;
  }

  // ------------------------------------------------------------ binding: every object animates through the same small set of props
  const DEF = { ty: 1, a: 1, r: 1, rc: 0, p2: 1, hl: 0, ld: 0, sig: 0, del: 0, h2: 0 };
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { props: { ...DEF, ...props } }), n = it.node;
    const q = n.querySelector('.qt'), qs = q ? q.dataset.s : '', crt = n.querySelector('.crt'), ar = [...n.querySelectorAll('.ar')], res = [...n.querySelectorAll('.res')];
    const refs = [...n.querySelectorAll('.ref')], sp = [...n.querySelectorAll('.sigp')], lead = n.querySelector('.lead'), gone = [...n.querySelectorAll('.gone')];
    const hd = n.querySelector('.hd'), hd2 = n.querySelector('.hd2');
    it.fn = (t, st) => {
      if (q) { const k = Math.round(qs.length * Math.min(1, Math.max(0, st.ty))); if (q.textContent.length !== k) q.textContent = qs.slice(0, k); crt.style.opacity = st.ty < 1 ? 1 : 0; }
      ar.forEach((r, i) => { r.style.opacity = 0.12 + 0.88 * Math.min(1, Math.max(0, st.a * (ar.length + 1) - i)); });
      res.forEach(r => { r.style.opacity = st.r; });
      const c = mixC(GOLD, RED, Math.min(1, st.rc));
      refs.forEach(r => { r.style.background = c; if (r.dataset.i === '2') { r.style.opacity = st.p2; r.style.outline = st.hl > 0.01 ? `${Math.max(4, OT * 0.14)}px solid rgba(242,184,75,${st.hl})` : 'none'; r.style.outlineOffset = `${OT * 0.12}px`; } });
      sp.forEach(s => { s.style.strokeDashoffset = String(1 - Math.min(1, st.sig)); s.style.opacity = st.sig > 0.01 ? 1 : 0; });
      if (lead) { lead.style.borderLeft = `${OT * 0.2}px solid rgba(242,184,75,${st.ld})`; lead.style.paddingLeft = `${OT * 0.35 * st.ld}px`; lead.firstChild.style.color = mixC('#F1F5F9', '#F2B84B', st.ld); }
      gone.forEach(g => { g.style.opacity = 1 - st.del; });
      if (hd2) { hd.style.opacity = 1 - st.h2; hd2.style.opacity = st.h2; }
    };
    return it;
  }
  const paper = (o = {}, box = MAIN, xy = MXY, props = {}) => { const [W, H] = BX(...box); return mk(paperHtml(W, H, o), xy, props); };
  const ai = (o = {}, box = MAIN, xy = MXY, props = {}) => { const [W, H] = BX(...box); return mk(aiHtml(W, H, o), xy, props); };
  const srch = (o = {}, box = MAIN, xy = MXY, props = {}) => { const [W, H] = BX(...box); return mk(srchHtml(W, H, o), xy, props); };
  const zoom = (o = {}, box = MAIN, xy = MXY, props = {}) => { const [W, H] = BX(...box); return mk(zoomHtml(W, H, o), xy, props); };
  const typeIn = (it, t, d) => { set(it, t, { ty: 0 }); to(it, t + 0.05, d, { ty: 1 }, 'linear'); };
  const find = (it, t, d = 0.8) => { set(it, t, { ty: 0, r: 0 }); to(it, t + 0.05, d, { ty: 1 }, 'linear'); to(it, t + d + 0.25, 0.3, { r: 1 }, 'out'); };

  // full-bleed macro of the question and the plain "Yes." (fix 8)
  function qaMacro(q, yes) {
    const W = VW * U, H = VH * U, p = Math.min(W, H) * 0.07;
    return mk(`<div style="position:relative;width:${W}px;height:${H}px;background:${UI};white-space:normal;padding:${P(H * 0.2, H * 0.17)}px ${p}px;box-sizing:border-box">
      <div style="background:#2c4462;border:4px solid #3d5a7e;border-radius:${MAC * 0.3}px;padding:${MAC * 0.35}px ${MAC * 0.5}px">${tx(`<span class="qt" data-s="${q}"></span><span class="crt" style="color:${GOLD}">|</span>`, MAC, TXT, 700)}</div>
      <div class="res" style="margin-top:${MAC * P(0.5, 0.9)}px;padding-left:${MAC * 0.5}px">${tx(yes, MAC * P(3.2, 2.1), TXT, 800)}</div></div>`, [50, 50]);
  }
  // full-bleed macro of the signature line with the pen (fix 8)
  const penSvg = (L) => `<svg width="${L}" height="${L * 0.12}" viewBox="0 0 200 24"><path d="M0 12 L22 4 L22 20Z" fill="${METAL}"/><path d="M0 12 L7 9.5 L7 14.5Z" fill="${INK}"/><rect x="22" y="3" width="168" height="18" rx="7" fill="${NAVY}"/><rect x="60" y="0" width="70" height="5" rx="2" fill="${GOLD}"/><rect x="180" y="3" width="14" height="18" rx="5" fill="#33507e"/></svg>`;
  function sigMacro() {
    const W = VW * U, H = VH * U, lw = W * 0.74, sh = H * P(0.24, 0.16);
    const it = mk(`<div style="position:relative;width:${W}px;height:${H}px;background:${PAPER};white-space:normal">
      <div style="position:absolute;left:${W * 0.08}px;right:${W * 0.08}px;top:${H * P(0.16, 0.2)}px">${rows(P(3, 5), MAC * 0.5, '#cfc6b3', { para: 99 })}</div>
      <div style="position:absolute;left:${W * 0.08}px;top:${H * P(0.52, 0.5)}px">${tx('Signature', MAC, '#53657d', 700)}</div>
      <div style="position:absolute;left:${W * 0.13}px;width:${lw}px;top:${H * P(0.6, 0.6)}px;height:${sh}px;border-bottom:${Math.max(5, MAC * 0.08)}px solid #53657d"><div style="position:absolute;left:3%;right:6%;bottom:${MAC * 0.15}px">${sigSvg('100%', sh * 0.9, NAVY, 6)}</div></div></div>`, [50, 50]);
    const L = W * P(0.55, 0.9);
    const y0 = P(82, 74);
    const pen = put(penSvg(L), [20, y0], { anchor: 'l', r: P(-28, -40) });
    return { it, pen, x0: 20, x1: 78, y0 };
  }

  // people: cast pictures only
  function person(n, xy, box, talk) {
    const [W, H] = BX(...box);
    const img = (s, op) => `<img src="${K.art}cast/p${n}_${s}.png" style="position:absolute;left:0;bottom:0;width:100%;height:94%;object-fit:contain;object-position:50% 100%;opacity:${op}">`;
    const it = put(`<div style="position:relative;width:${W}px;height:${H}px;border-radius:${Math.min(W, H) * 0.07}px;background:linear-gradient(180deg,#22385a,#16243a);overflow:hidden">${img('a', 1)}${talk ? img('b', 0) : ''}</div>`, xy);
    if (talk) { const [a, b] = it.node.querySelectorAll('img'); it.fn = t => { let open = false; if (t >= talk[0] && t < talk[1]) { const x = (t - talk[0]) * 6.5; open = (x % 1) < 0.5 && Math.sin(x * 1.7) > -0.6; } a.style.opacity = open ? 0 : 1; b.style.opacity = open ? 1 : 0; }; }
    return it;
  }
  function monitor(W, H, inner) {
    const mh = H * 0.86, pad = W * 0.022, sw = W - 2 * pad, sh = mh - 2 * pad;
    return `<div style="position:relative;width:${W}px;height:${H}px"><div style="width:${W}px;height:${mh}px;background:#2b3c55;border-radius:${pad * 1.3}px;padding:${pad}px;box-sizing:border-box;box-shadow:0 20px 50px rgba(0,0,0,.5),inset 0 0 0 3px #3a5373">
      <div style="position:relative;width:${sw}px;height:${sh}px;border-radius:${pad * 0.5}px;overflow:hidden;white-space:normal">${inner(sw, sh)}</div></div>
      <div style="position:absolute;left:${W * 0.45}px;top:${mh}px;width:${W * 0.1}px;height:${H * 0.1}px;background:#2f4664"></div>
      <div style="position:absolute;left:${W * 0.3}px;bottom:0;width:${W * 0.4}px;height:${H * 0.05}px;border-radius:${H * 0.02}px;background:#2f4664"></div></div>`;
  }
  const mon = (inner, box, xy, props = {}) => { const [W, H] = BX(...box); return mk(monitor(W, H, inner), xy, props); };

  // court desk: wood across the bottom, the active paper on it
  const deskBand = () => { const [W, H] = BX(...P([100, 30], [100, 26])); return put(`<div style="width:${W}px;height:${H}px;background:linear-gradient(180deg,#94684a 0,${WOOD} ${H * 0.1}px,#5e4130 100%);box-shadow:0 -8px 24px rgba(0,0,0,.45)"></div>`, P([50, 86], [50, 88])); };
  const DESKP = P([62, 70], [90, 72]), DESKXY = P([50, 57], [50, 58]);         // phone: paper fills down to 94% (fix 4)

  // ============================================================== THE NUMBER  open1-open4
  const fil0 = paper({ sig: false });
  const cSix = cap('Six cases. None real.', GOLD);
  set(fil0, 0, { o: 1 }); cur = [fil0];
  add(S('open1') + 0.4, cSix);
  // open2: the answer that made them, then one reference (the only readable one) travels into the filing
  const a0 = ai({ prompt: 'Find cases that help me.' });
  const cAI = cap('Made up by AI', GOLD);
  shot(S('open2'), [a0, cAI]); set(a0, S('open2'), { a: 0.2 }); to(a0, S('open2') + 0.3, 1.4, { a: 1 }, 'linear');
  const fil1 = paper({ sig: false }, MAIN, MXY, { p2: 0 });
  const chip = (txt = 'Case name · Case no.') => put(`<div style="background:${GOLD};border-radius:${OT * 0.25}px;padding:${OT * 0.25}px ${OT * 0.5}px;box-shadow:0 10px 30px rgba(0,0,0,.45)">${tx(txt, OT * 1.15, INK, 800)}</div>`, P([50, 30], [50, 32]));
  const ch0 = chip();
  shot(F('open2', 0.5), [fil1, ch0, cAI]);
  to(ch0, F('open2', 0.62), 0.6, { dv: P(-1.6, -3.2), s: 0.55 }); to(ch0, F('open2', 0.62) + 0.5, 0.25, { o: 0 }); to(fil1, F('open2', 0.62) + 0.5, 0.3, { p2: 1, hl: 1 });
  cur = cur.filter(x => x !== ch0);
  // open3: the judge's search, three references one after the other
  const s0 = srch({ title: 'Court records' }, MAIN, MXY, { ty: 0, r: 0 });
  shot(S('open3') - 0.2, [s0]);
  [0, 0.34, 0.68].forEach(k => find(s0, F('open3', k), 0.45));
  const cTrue = cap('A true story', GOLD);
  add(S('open4'), cTrue);

  // ============================================================== A SMALL LAW FIRM  place1-place5
  // place1: a flat boarding pass (fix 3), then it slides onto the cream complaint
  const passHtml = (W, H) => { const f = Math.max(OT, Math.min(W, H) * 0.09); return `<div style="position:relative;width:${W}px;height:${H}px;background:#f7f4ec;border-radius:${f * 0.4}px;overflow:hidden;white-space:normal;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex">
    <div style="flex:1;padding:${f * 0.6}px ${f * 0.7}px;display:flex;flex-direction:column;justify-content:space-between">${tx('BOARDING PASS', f * 0.9, '#3b5f8a', 800, 'letter-spacing:.08em')}
      <div style="display:flex;align-items:center;gap:${f * 0.4}px;flex-wrap:wrap">${tx('El Salvador', f, INK, 800)}${tx('→', f * 1.2, GOLD, 800)}${tx('New York', f, INK, 800)}</div>
      <div style="height:${f * 0.35}px;width:55%;border-radius:${f}px;background:#cfc6b3"></div></div>
    <div style="flex:none;width:${W * 0.26}px;border-left:${f * 0.08}px dashed #9fb0c4;background:#e8eef5;display:flex;align-items:center;justify-content:center"><div style="width:60%;height:70%;background:repeating-linear-gradient(90deg,${INK} 0 ${f * 0.12}px,transparent ${f * 0.12}px ${f * 0.28}px)"></div></div></div>`; };
  const [PW, PH] = BX(...P([80, 56], [92, 40]));
  const pass = put(passHtml(PW, PH), P([50, 58], [50, 58]), { z: 400 });
  const cInj = cap('An injured passenger');
  shot(S('place1') - 0.4, [pass, cInj]);
  to(pass, S('place1') + 0.5, 0.55, { r: -3 }, 'out');
  const cKnee = cap('A serving cart hit his knee, he says', RED);
  swap(F('place1', 0.45), cInj, cKnee);
  const claim = paper({ title: 'Legal claim', sig: false, nref: 0, seal: true });
  const cNY = cap('New York, 2022');
  shot(S('place2') - 0.1, [claim, pass, cNY]);
  to(pass, S('place2') + 0.2, 0.6, { s: P(0.5, 0.55), du: P(3.0, 1.6), dv: P(-1.6, -3.8), r: 8 });
  to(pass, S('place2') + 1.0, 0.4, { o: 0 }); cur = cur.filter(x => x !== pass);
  // place3 (fix 1): two portraits at the sides, the shared document in the middle
  const lp1 = person(1, P([12, 58], [50, 34]), P([20, 60], [64, 24]));
  const lp4 = person(4, P([88, 58], [50, 34]), P([20, 60], [64, 24]));
  const workDoc = paper({ sig: true, nref: 0 }, P([52, 76], [92, 52]), P([50, 58], [50, 73]));
  const cNot = cap('He cannot work in this court', RED);
  shot(S('place3') - 0.1, [lp1, workDoc, cNot]);
  const cSigns = cap('His colleague signs', MINT);
  if (K.portrait) shot(F('place3', 0.5), [lp4, workDoc, cSigns]);
  else { swap(F('place3', 0.5), cNot, cSigns); add(F('place3', 0.5), lp4); }
  to(workDoc, F('place3', 0.62), 1.4, { sig: 1 }, 'linear');
  const obj = paper({ title: 'The airline replies', big: 'Too late to sue', bigCol: '#b23b3b', sig: false, nref: 0 });
  const cJan = cap('January 2023', GOLD);
  shot(S('place4') - 0.1, [obj, cJan]);
  const s1 = srch({ title: "The firm's search service", query: 'Cases from this court', result: 'Very few results', rc: '#8a5a1a' }, MAIN, MXY, { ty: 0, r: 0 });
  const cFew = cap('Few cases available');
  shot(S('place5') - 0.1, [s1]); find(s1, S('place5') + 0.6, 1.0); add(F('place5', 0.45), cFew);

  // ============================================================== THE CHAT BOX  chat1-chat6
  const c1 = ai({ prompt: 'Find cases that help me.' }, MAIN, MXY, { ty: 0, a: 0 });
  const cSE = cap('He thinks it is a search engine');
  shot(S('chat1') - 0.1, [c1, cSE]);
  drop(S('chat2'), cSE);
  typeIn(c1, S('chat2') + 0.2, 1.6);
  const c2 = ai({ prompt: 'Show me more cases.' }, MAIN, MXY, { ty: 0, a: 0 });
  shot(S('chat3') - 0.15, [c2], { d: 0.15, scale: 0 }); typeIn(c2, S('chat3') + 0.1, 0.9);
  to(c2, S('chat4') + 0.1, 3.2, { a: 1 }, 'linear');
  const cReal = cap('It sounds real.', GOLD);
  add(F('chat4', 0.6), cReal);
  const s2 = srch({ title: 'Legal research' }, MAIN, MXY, { ty: 0, r: 0 });
  const cCant = cap('He cannot find it', RED);
  shot(S('chat5') - 0.1, [s2]); find(s2, S('chat5') + 0.3, 1.1); add(F('chat5', 0.6), cCant);
  // chat6: the reference is pasted into the filing anyway, and held
  const fil2 = paper({ sig: true, noSigPath: false }, MAIN, MXY, { p2: 0 });
  const ch1 = chip(), cAny = cap('He uses it anyway.', RED);
  shot(S('chat6') - 0.25, [fil2, ch1, cAny], { d: 0.2 });
  to(ch1, S('chat6') + 0.1, 0.5, { dv: P(-1.6, -3.2), s: 0.55 }); to(ch1, S('chat6') + 0.5, 0.2, { o: 0 }); to(fil2, S('chat6') + 0.5, 0.25, { p2: 1, hl: 1 });
  cur = cur.filter(x => x !== ch1);
  // YOUR TURN: the failed search, above the player controls; the filing peeks in at the bottom edge (fix 2)
  const s3 = srch({ title: 'Legal research' }, P([80, 62], [92, 56]), P([50, 40], [50, 46]));
  const [PKW, PKH] = BX(...P([70, 60], [92, 40]));
  const peek = mk(paperHtml(PKW, PKH, { sig: false }), P([50, 100], [50, 96]), { hl: 1 });
  shot(S('turn') - 0.2, [s3, peek]);

  // ============================================================== THE COURT  court1-court5
  // court1: macro of the pen on the signature line (fix 8)
  const sm1 = sigMacro(), cNoChk = cap('Signed without checking', '#b23b3b',{ xy: P([50, 14], [50, 10]) });
  shot(S('court1') - 0.3, [sm1.it, sm1.pen, cNoChk]);
  to(sm1.it, F('court1', 0.35), 2.2, { sig: 1 }, 'linear'); to(sm1.pen, F('court1', 0.35), 2.2, { du: (sm1.x1 - sm1.x0) / 100 * VW }, 'linear');
  // court2: the airline's search; then a red "Not found" flag stamps onto the lawyers' own filing
  const s4 = srch({ title: "Airline's lawyers search" }, MAIN, MXY, { ty: 0, r: 0 });
  const cThey = cap('They cannot find them', RED);
  shot(S('court2') - 0.2, [s4, cThey]); find(s4, S('court2') + 0.4, 0.9);
  const fil3 = paper({ sig: true }, MAIN, MXY, { sig: 1, hl: 1 });
  const flag = put(`<div style="border:${OT * 0.16}px solid ${RED};border-radius:${OT * 0.3}px;padding:${OT * 0.2}px ${OT * 0.7}px;background:rgba(242,235,221,.92)">${tx('NOT FOUND', OT * 1.7, '#c24141', 800, 'letter-spacing:.08em')}</div>`, P([50, 52], [50, 52]), { r: -8 });
  const cStill = cap('He still trusts the chatbot');
  shot(F('court2', 0.45), [fil3, cStill]);
  fadeIn(flag, F('court2', 0.45) + 0.6, 0.25, { scale: 1.6 }); cur = [...cur, flag];
  // court3-court5: the court desk, one paper at a time
  const desk1 = deskBand();
  const order = paper({ title: 'From the judge', big: 'Provide the cases', bigCol: NAVY, sig: false, nref: 0, seal: true }, DESKP, DESKXY);
  const cApr = cap('April 2023', GOLD);
  shot(S('court3') - 0.2, [desk1, order, cApr]);
  const letter = paper({ title: 'Asking for more time', big: 'On holiday', bigCol: NAVY, sig: true, nref: 0 }, DESKP, DESKXY, { sig: 1 });
  const cExc = cap('The excuse was false.', RED);
  shot(S('court4') - 0.1, [desk1, letter]); add(F('court4', 0.62), cExc);
  const copies = paper({ title: 'Copies of the cases', insert: true, sig: false, nref: 0 }, DESKP, DESKXY);
  const cExt = cap('Invented case extracts', RED), cNob = cap('Still nobody tells the truth');
  shot(S('court5') - 0.1, [desk1, copies, cExt]); swap(F('court5', 0.6), cExt, cNob);

  // ============================================================== THE TRUTH  rev1-rev7
  const demand = paper({ title: 'From the judge', big: 'Explain these cases', bigCol: '#b23b3b', sig: false, nref: 0, seal: true }, DESKP, DESKXY);
  const cMay = cap('4 May 2023', GOLD);
  shot(S('rev1') - 0.1, [desk1, demand, cMay]);
  const a1 = ai({ prompt: 'Show me more cases.' });
  const cGPT = cap('They came from ChatGPT', GOLD);
  shot(S('rev2') - 0.1, [a1, cGPT]);
  const qa1 = qaMacro('Is this case real?', 'Yes.');
  set(qa1, 0, { ty: 0, r: 0 });
  shot(S('rev3') - 0.2, [qa1]); typeIn(qa1, S('rev3') + 0.2, 1.3); set(qa1, F('rev3', 0.62), { r: 1 });
  const [ZW, ZH] = BX(...MAIN);
  const enl = put(`<div style="width:${ZW}px;height:${ZH}px;background:${PAPER};border-radius:${ZH * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.5);padding:${ZH * 0.08}px;box-sizing:border-box;white-space:normal;overflow:hidden">${tx('One of the invented cases', OT, '#53657d', 700, `margin-bottom:${OT * 0.6}px`)}${rows(9, OT * P(1.2, 1.25), '#a99f8c', { para: 4 })}</div>`, MXY);
  const cGib = cap('The reasoning made no sense', RED);
  shot(S('rev4') - 0.1, [enl, cGib]); to(enl, S('rev4') + 0.3, 3, { s: 1.06 });
  const fil4 = paper({ sig: true }, MAIN, MXY, { sig: 1 });
  const cAll = cap('All six were invented', RED);
  shot(S('rev5') - 0.1, [fil4, cAll]); to(fil4, F('rev5', 0.25), 0.4, { rc: 1 });
  // the courtroom microphone: completely still for the admission
  const desk2 = deskBand();
  const [MW, MH] = BX(...P([60, 66], [94, 48]));
  const micSvg = `<svg width="${MW}" height="${MH}" viewBox="0 0 100 100" preserveAspectRatio="xMidYMax meet"><ellipse cx="44" cy="95" rx="26" ry="5" fill="#4a5868"/><rect x="40" y="50" width="8" height="46" rx="3" fill="${METAL}"/>
    <path d="M44 52 C44 34 52 26 60 22" fill="none" stroke="${METAL}" stroke-width="5.5" stroke-linecap="round"/><g transform="rotate(48 68 17)"><rect x="58" y="-4" width="20" height="36" rx="10" fill="#2b3a4f" stroke="${METAL}" stroke-width="2.4"/>
    <path d="M61 3 H75 M61 8 H75 M61 13 H75 M61 18 H75" stroke="#6a7c93" stroke-width="1.6"/></g></svg>`;
  const mic = put(micSvg, P([50, 46], [50, 52]));
  const cHear = cap('At the hearing');
  shot(S('rev6') - 0.1, [desk2, mic, cHear]);
  const cQuote = cap('“I just never thought it could be made up.”', TXT, { xy: P([50, 13], [50, 13]) });
  swap(S('rev7') - 0.2, cHear, cQuote);

  // ============================================================== HOW IT ENDED  end1-end4
  const sOrd = paper({ title: 'Court order', big: '$5,000', bigSize: 1.4, bigCol: NAVY, sig: false, nref: 0, seal: true }, DESKP, DESKXY);
  const cJun = cap('22 June 2023', GOLD);
  shot(S('end1') - 0.3, [desk2, sOrd, cJun]);
  const amt = zoom({ big: '$5,000', size: P(OT * 3.2, OT * 2.6) });
  const cPay = cap('Lawyers and firm must pay');
  shot(S('end2') - 0.1, [amt, cPay]);
  // end3: one envelope; its address changes with the narration (fix: one object, no cycle)
  const [EW, EH] = BX(...P([72, 56], [92, 56]));
  const env = (to_) => `<div style="position:relative;width:${EW}px;height:${EH}px;background:#fbf8f1;border-radius:${EH * 0.04}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal">
    <svg style="position:absolute;inset:0" width="${EW}" height="${EH}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 L50 46 L100 0" fill="none" stroke="#d8cfbd" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>
    <div style="position:absolute;right:${EW * 0.05}px;top:${EH * 0.07}px;width:${EH * 0.16}px;height:${EH * 0.2}px;border:3px dashed ${GOLD};background:#f4e6c6"></div>
    <div style="position:absolute;left:${EW * 0.12}px;right:${EW * 0.08}px;top:${EH * 0.55}px">${tx(to_, OT * 1.45, NAVY, 800)}<div style="margin-top:${OT * 0.4}px;height:${OT * 0.35}px;width:60%;border-radius:${OT}px;background:#d8cfbd"></div></div></div>`;
  const ENXY = P([50, 56], [50, 62]);
  const desk3 = deskBand();
  const e1 = put(env('To the passenger'), ENXY), e2 = put(env('To each judge named'), ENXY);
  const cWrite = cap('They must write letters'), cEach = cap('Each affected judge', GOLD);
  shot(S('end3') - 0.2, [desk3, e1, cWrite]);
  shot(F('end3', 0.5), [desk3, e2, cEach], { d: 0.25, scale: 0 });
  const sm2 = sigMacro(); set(sm2.it, 0, { sig: 1 }); set(sm2.pen, 0, { du: (sm2.x1 - sm2.x0) / 100 * VW });
  const cAIok = cap('AI help is not wrong in itself', NAVY, { xy: P([50, 14], [50, 10]) }), cSigner = cap('The signer must check.', '#8a5a1a',{ xy: P([50, 14], [50, 10]) });
  shot(S('end4') - 0.1, [sm2.it, sm2.pen, cAIok]); swap(F('end4', 0.45), cAIok, cSigner);
  to(sm2.pen, F('end4', 0.5), 0.6, { dv: 0.35, r: P(-34, -46) }, 'out');

  // ============================================================== WHAT WENT WRONG  trick1-trick3
  const pas1 = ai({ noPrompt: true, lead: 'Here is a case that supports you:', refAt: [3] });
  const cRight = cap('Sounds right. Can be wrong.');
  shot(S('trick1') - 0.1, [pas1, cRight]);
  const rz1 = zoom({ dark: true, chip: 'Case name · Case no.', size: P(OT * 1.6, OT * 1.25) });
  const cProof = cap('Even the proof can be invented.', GOLD);
  shot(S('trick2') - 0.1, [rz1, cProof]); fadeIn(rz1, S('trick2') + 0.1, 0.55, { scale: 0.6 });
  const qa2 = qaMacro('Are you sure?', 'Yes.');
  set(qa2, 0, { ty: 0, r: 0 });
  shot(S('trick3') - 0.2, [qa2]); typeIn(qa2, S('trick3') + 0.2, 0.9); set(qa2, F('trick3', 0.6), { r: 1 });

  // ============================================================== ONE REAL SOURCE  back1-back6 (imagined)
  const fil5 = paper({ sig: true, title: 'Court filing · draft' }, MAIN, MXY, { hl: 1 });
  const cIm = cap('Imagine: back at the desk', GOLD);
  shot(S('back1') - 0.1, [fil5, cIm]);
  const s5 = srch({ title: 'Free law website' }, MAIN, MXY, { ty: 0, r: 0 });
  const cType = cap('He looks it up');
  shot(S('back2') - 0.1, [s5, cType]); typeIn(s5, S('back2') + 0.8, 1.4);
  set(s5, S('back3') - 0.1, { r: 1 }); to(s5, S('back3') - 0.1, 0.5, { s: 1.03 }, 'out');
  const cNothing = cap('Nothing.', RED); swap(S('back3') - 0.1, cType, cNothing);
  const fil6 = paper({ sig: true, title: 'Court filing · draft' }, MAIN, MXY, { hl: 1 });
  const cDont = cap('He does not use it', MINT);
  shot(S('back4') - 0.1, [fil6, cDont]); to(fil6, S('back4') + 0.9, 0.6, { p2: 0, hl: 0 });
  // back5: the two lawyers and the shared monitor with the result
  const bp1 = person(1, P([13, 60], [27, 35]), P([22, 64], [44, 24]), [S('back5'), E('back5')]);
  const bp4 = person(4, P([87, 60], [73, 35]), P([22, 64], [44, 24]));
  const bm = mon((sw, sh) => srchHtml(sw, sh, { title: 'Free law website' }), P([50, 76], [94, 50]), P([50, 58], [50, 73]));
  const cCan = cap('“I cannot find this case.”', TXT);
  shot(S('back5') - 0.4, [bp1, bp4, bm]); add(S('back5'), cCan);
  const fil7 = paper({ sig: true, title: 'Court filing · draft' }, MAIN, MXY, { p2: 0 });
  const cReal2 = cap('Check the real source.', MINT);
  shot(S('back6') - 0.1, [fil7, cReal2]);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea14
  // idea1-idea6 (fix 7): one AI paragraph being written, a zoom into its citation, back to the six on the filing
  const pas2 = ai({ noPrompt: true, lead: 'Here is a case that supports you:', refAt: [3, 9] }, MAIN, MXY, { a: 0 });
  shot(S('idea1') - 0.2, [pas2]);
  to(pas2, S('idea1') + 0.2, E('idea3') - S('idea1'), { a: 1 }, 'linear');
  const cConf = cap('Confabulation', GOLD, { pre: 'NIST (US standards institute) calls it' });
  const cMake = cap('Making things up, and sounding sure', GOLD);
  add(S('idea2') + 0.1, cConf); swap(F('idea2', 0.55), cConf, cMake);
  const cLie = cap('Not lying on purpose');
  swap(S('idea3'), cMake, cLie);
  const cConv = cap('Sounding sure makes people believe it', GOLD);
  swap(S('idea4'), cLie, cConv); to(pas2, S('idea4') + 0.3, 0.6, { ld: 1 });
  const rz2 = zoom({ dark: true, chip: 'Case name · Case no.', size: P(OT * 1.6, OT * 1.25) });
  const cInv = cap('The source can be invented', RED);
  shot(S('idea5') - 0.1, [rz2, cInv]); fadeIn(rz2, S('idea5') + 0.1, 0.55, { scale: 0.6 });
  const cHard = cap('Hard to count');
  shot(S('idea6') - 0.1, [rz2, cHard]);
  const fil8 = paper({ sig: true, title: 'Court filing', title2: 'Office report' }, MAIN, MXY, { rc: 1 });
  const cSixC = cap('Six fake in this one case', RED);
  shot(F('idea6', 0.5), [fil8, cSixC]);
  // idea7: the same paper morphs into an office document (only the header changes)
  const cOff = cap('The same thing, at your office', GOLD);
  swap(S('idea7') - 0.1, cSixC, cOff);
  to(fil8, S('idea7') + 0.2, 0.6, { h2: 1, rc: 0 });
  // idea8: one, you ask
  const ip6 = person(6, P([18, 58], [50, 34]), P([30, 72], [62, 24]));
  const im1 = mon((sw, sh) => aiHtml(sw, sh, { prompt: 'Find the policy rule.', refAt: [3] }), P([62, 74], [94, 50]), P([64, 58], [50, 73]), { ty: 0, a: 0 });
  const cOne = cap('One: you ask a chatbot');
  shot(S('idea8') - 0.2, [ip6, im1, cOne]); typeIn(im1, S('idea8') + 0.6, 1.4);
  // idea9: two, it sounds sure
  const im2 = mon((sw, sh) => aiHtml(sw, sh, { prompt: 'Find the policy rule.', lead: 'The rule is clear. See:', refAt: [2] }), P([86, 76], [94, 72]), MXY, { a: 0 });
  const cTwo = cap('Two: it sounds sure', GOLD);
  shot(S('idea9') - 0.1, [im2, cTwo]); to(im2, S('idea9') + 0.3, 2.2, { a: 1 }, 'linear'); to(im2, F('idea9', 0.6), 0.5, { ld: 1 });
  // idea10: three, it goes into your work
  const wd = paper({ title: 'Note to my manager', insert: true, sig: true, nref: 0 }, MAIN, MXY, { del: 1 });
  const cThree = cap('Three: you use it. Now it is yours', RED);
  shot(S('idea10') - 0.1, [wd, cThree]); to(wd, S('idea10') + 0.4, 0.6, { del: 0 });
  // idea11: warning signs: a sure tone, a source that will not open
  const im3 = mon((sw, sh) => aiHtml(sw, sh, { prompt: 'Find the policy rule.', lead: 'The rule is clear. See:', refAt: [2] }), P([86, 76], [94, 72]), MXY, { ld: 1 });
  const cSure = cap('Warning sign: a very sure tone', GOLD);
  shot(S('idea11') - 0.1, [im3, cSure]);
  const s6 = srch({ title: 'Policy website', query: 'Policy rule 4.2', result: 'No matching section' }, MAIN, MXY, { ty: 0, r: 0 });
  const cOpen = cap('A source you cannot open', RED);
  shot(F('idea11', 0.45), [s6, cOpen]); find(s6, F('idea11', 0.45) + 0.3, 0.8);
  // idea12: asking it is not a check
  const qa3 = qaMacro('Is this real?', 'Yes.');
  set(qa3, 0, { ty: 0, r: 0 });
  shot(S('idea12') - 0.2, [qa3]); typeIn(qa3, S('idea12') + 0.3, 0.8); set(qa3, F('idea12', 0.45), { r: 1 });
  // idea13: the defence: the original policy, one search at a time (each query replaces the last)
  const pol = (q, res) => srch({ title: 'Official policy (original)', query: q, result: res, rc: '#53657d', bg: PAPER, band: NAVY, ink: true }, MAIN, MXY, { ty: 0, r: 0 });
  const pq = [pol('The rule name', 'Not found'), pol('The rule number', 'Not found'), pol('“The quoted words”', 'Not found')];
  const cChk = cap('Check the original source', MINT);
  shot(S('idea13') - 0.1, [pq[0], cChk]); find(pq[0], S('idea13') + 0.3, 0.6);
  shot(F('idea13', 0.36), [pq[1], cChk], { d: 0.15, scale: 0 }); find(pq[1], F('idea13', 0.36) + 0.3, 0.6);
  shot(F('idea13', 0.7), [pq[2], cChk], { d: 0.15, scale: 0 }); find(pq[2], F('idea13', 0.7) + 0.3, 0.6);
  // idea14: the unsupported passage is deleted before signing
  const wd2 = paper({ title: 'Note to my manager', insert: true, sig: true, nref: 0 });
  const cNoUse = cap('Not found? Do not use it.', MINT), cResp = cap('You are responsible.', GOLD);
  shot(S('idea14') - 0.1, [wd2, cNoUse]); to(wd2, S('idea14') + 0.6, 0.7, { del: 1 });
  swap(F('idea14', 0.5), cNoUse, cResp); to(wd2, F('idea14', 0.6), 1.2, { sig: 1 }, 'linear');

  // ============================================================== REMEMBER  close1-close4 (one unsigned document, fix 5)
  const [DW, DH] = BX(...MAIN);
  const cdoc = mk(paperHtml(DW, DH, { sig: true, title: 'Court filing · draft' }), MXY, { hl: 1 });
  const pen = put(penSvg(DW * P(0.42, 0.6)), P([62, 82], [58, 86]), { r: P(-30, -40) });
  const cStory = cap('Remember this story');
  shot(S('close1') - 0.3, [cdoc, pen, cStory]);
  const rz3 = zoom({ chip: 'Case name · Case no.', size: P(OT * 1.6, OT * 1.25) });
  const cSure2 = cap('A sure answer is not proof.', GOLD);
  shot(S('close2') - 0.1, [rz3, cSure2]); fadeIn(rz3, S('close2') + 0.1, 0.5, { scale: 0.6 });
  const cdoc2 = mk(paperHtml(DW, DH, { sig: true, title: 'Court filing · draft' }), MXY, { hl: 1 });
  const pen2 = put(penSvg(DW * P(0.42, 0.6)), P([62, 82], [58, 86]), { r: P(-30, -40) });
  const cVer = cap('Cannot find it? Do not use it.', MINT);
  shot(S('close3') - 0.1, [cdoc2, pen2, cVer]); to(cdoc2, S('close3') + 0.8, 0.6, { p2: 0, hl: 0 });
  // close4: Stop (pen pulls away), Check another way (banner over the citation), Tell someone (colleague slides in)
  const cd = dur('close4');
  const cdoc3 = mk(paperHtml(DW, DH, { sig: true, title: 'Court filing · draft' }), MXY, { hl: 1 });
  const pen3 = put(penSvg(DW * P(0.42, 0.6)), P([62, 82], [58, 86]), { r: P(-30, -40) });
  shot(S('close4') - 0.3, [cdoc3, pen3], { d: 0.2 });
  to(pen3, S('close4') + 0.05, 0.45, { du: P(3.5, 2.6), dv: -1.2, o: 0 }, 'out');
  const ban = put(`<div style="background:${RED};border-radius:${OT * 0.3}px;padding:${OT * 0.3}px ${OT * 0.8}px;box-shadow:0 10px 30px rgba(0,0,0,.45)">${tx('No matching case', OT * 1.25, '#fff', 800)}</div>`, P([50, 50], [50, 57]));
  fadeIn(ban, S('close4') + cd * 0.34, 0.3, { shift: [P(-4, -3), 0] }); cur = [...cur, ban];
  const col4 = person(4, P([86, 58], [50, 27]), P([24, 66], [54, 22]));
  const tT = S('close4') + cd * 0.68;
  to(cdoc3, tT - 0.1, 0.4, P({ du: -1.9, s: 0.86 }, { dv: -1.3, s: 0.82 })); to(ban, tT - 0.1, 0.4, P({ du: -1.9, s: 0.86 }, { dv: -1.4, s: 0.82 }));
  fadeIn(col4, tT, 0.35, { shift: [P(3, 0), P(0, 1)] }); cur = [...cur, col4];
}
