// fake-cases-2023 "The Cases That Did Not Exist". Story: lessons/fake-cases-2023/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every beat is a ChatGPT picture (web/art/fake-cases/picNN.png) filling the frame, with a slow push-in or pan.
// The story's objects (the six cases, search pages, the chatbot answer, $5,000, letters) and short captions sit on top.
// Phone (9:16): the same picture cropped onto the people (focus fx/fy), never letterboxed.
export default function (K) {
  const { S, E, dur, P, VW, VH, U, el, to, set, fadeIn, fadeOut, cam, cover } = K;
  cam(0, 0, [0, 20], 360);
  const BG = '#0B1629', PAPER = '#F2EBDD', UI = '#20334A', GOLD = '#F2C46B', RED = '#FF8A80', MINT = '#7EE0C9',
    TXT = '#F6F8FB', INK = '#1d2a40', NAVY = '#22365a';
  const REF = '#C9A76A';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const back = cover(1, 2, BG); set(back, 0, { o: 1 });

  // ------------------------------------------------------------ layout (design coordinates: % of the frame, from top-left)
  const F = (id, f) => S(id) + dur(id) * f;
  const UV = (x, y) => [(x / 100 - 0.5) * VW, (0.5 - y / 100) * VH];
  const BX = (w, h) => [Math.round(w / 100 * VW * U), Math.round(h / 100 * VH * U)];
  let zc = 200;
  const put = (html, [x, y], o = {}) => { const [u, v] = UV(x, y); return el(html, { u, v, z: ++zc, ...o }); };
  const tx = (s, px, c = TXT, w = 700, extra = '') => `<div style="${FONT}font-weight:${w};font-size:${Math.round(px)}px;line-height:1.18;color:${c};${extra}">${s}</div>`;
  const CAP = P(54, 88), OT = P(34, 60), MAC = P(66, 116);     // caption 6%+ of frame height, object text 4%+
  const CB = P([50, 95.5], [50, 96]);                          // captions sit on a soft dark band at the bottom
  const band = (inner, maxW) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.8);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const cap = (s, c = TXT, o = {}) => put(band(`${o.pre ? tx(o.pre, CAP * 0.72, GOLD, 700, `margin-bottom:${CAP * 0.12}px`) : ''}${tx(s, o.size || CAP, c, 800)}`, (o.w || P(90, 96)) / 100 * VW * U), o.xy || CB, { anchor: o.anchor || 'b' });
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mixC = (a, b, m) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * m)).join(',')})`; };

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus)
  const IA = 1672 / 941;
  let pz = 5, curPic = null;
  function pic(n, init) {
    const W = VW * U, H = VH * U;
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}fake-cases/pic${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  // cut to a picture (soft 0.5 s cross-fade); the old one goes once the new one covers it
  function scene(t, it, d = 0.5) { fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }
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

  // ------------------------------------------------------------ ink strokes (unimportant text) with gold references inside the lines
  function rows(n, lh, col, { refAt = [], para = 5, refW = 0.34, cls = '' } = {}) {
    let seed = 17, s = '';
    const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < n; i++) {
      const end = i % para === para - 1, k = refAt.indexOf(i);
      const segs = []; const m = 2 + Math.floor(R() * 3);
      for (let j = 0; j < m; j++) segs.push(`<i style="flex:${0.6 + R()};height:${lh * 0.3}px;border-radius:${lh}px;background:${col}"></i>`);
      if (k >= 0) segs.splice(1, 0, `<b class="ref" data-i="${k}" style="flex:0 0 ${refW * 100}%;height:${lh * 0.62}px;border-radius:${lh * 0.16}px;background:${REF}"></b>`);
      s += `<div class="${cls}" style="display:flex;align-items:center;gap:${lh * 0.3}px;height:${lh}px;width:${end ? 55 + R() * 25 : 100}%">${segs.join('')}</div>`;
      if (end) s += `<div style="height:${lh * 0.45}px"></div>`;
    }
    return s;
  }
  const nRows = (avail, lh, para = 5) => Math.max(2, Math.floor(avail / (lh * (1 + 0.45 / para))));

  // a legal paper: title, optional big words, ink lines
  function paperHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.07, f = OT * 1.1, lh = Math.max(OT * 0.62, H * 0.05);
    const titleH = f * 1.3 + p * 0.5;
    const bigH = o.big ? OT * (o.bigSize || 1.7) * 1.25 * (o.bigLines || 1) + p : 0;
    const n = nRows(H - 2 * p - titleH - bigH - p * 0.3, lh);
    let body = rows(n, lh, '#cfc6b3', {});
    if (o.insert) {                                                   // generated paragraphs pasted into the paper (slate block)
      const m = Math.max(2, Math.floor(n * 0.4));
      body = rows(Math.floor((n - m) / 2), lh, '#cfc6b3', {}) + `<div class="gone" style="background:${UI};border-radius:${lh * 0.3}px;padding:${lh * 0.35}px ${lh * 0.5}px;margin:${lh * 0.2}px 0">${rows(m, lh * 0.9, '#c9d3e0', { refAt: [1], refW: 0.36 })}</div>` + rows(Math.floor((n - m) / 2), lh, '#cfc6b3', {});
    }
    const big = o.big ? `<div style="margin:${p * 0.3}px 0 ${p * 0.5}px;padding:${OT * 0.3}px ${OT * 0.5}px;border-left:${OT * 0.22}px solid ${o.bigCol || NAVY};background:rgba(255,255,255,.45)">${tx(o.big, OT * (o.bigSize || 1.7), o.bigCol || NAVY, 800)}</div>` : '';
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">
      <div style="display:flex;align-items:center;gap:${f * 0.5}px;border-bottom:${Math.max(3, f * 0.08)}px solid ${NAVY};padding-bottom:${p * 0.3}px;margin-bottom:${p * 0.3}px">${o.seal ? `<div style="flex:none;width:${f * 1.1}px;height:${f * 1.1}px;border-radius:50%;border:${f * 0.12}px solid ${NAVY}"></div>` : ''}${tx(o.title || 'Court filing', f, NAVY, 800)}</div>
      ${big}${body}</div>`;
  }

  // the chatbot answer surface: the request field, the written answer below (or one big reply)
  function aiHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.06, f = o.f || OT, lh = Math.max(OT * 0.6, H * 0.05);
    const field = o.noPrompt ? '' : `<div style="display:flex;align-items:center;gap:${f * 0.5}px;background:#2c4462;border:${Math.max(2, f * 0.06)}px solid #3d5a7e;border-radius:${f * 0.35}px;padding:${f * 0.45}px ${f * 0.6}px;min-height:${f * 1.25}px">
      <div style="flex:1">${tx(`<span class="qt" data-s="${o.prompt || ''}"></span><span class="crt" style="color:${GOLD}">|</span>`, f, TXT, 700)}</div>
      <div style="flex:none;width:${f * 1.3}px;height:${f * 1.3}px;border-radius:50%;background:${GOLD};display:grid;place-items:center">${tx('↑', f * 0.9, INK, 800)}</div></div>`;
    const lead = o.lead ? `<div class="lead" style="margin:${p * 0.5}px 0 ${p * 0.3}px">${tx(o.lead, OT, TXT, 700)}</div>` : '';
    let ans;
    if (o.yes) ans = `<div class="res" style="margin-top:${p * 0.8}px">${tx(o.yes, f * 2.2, TXT, 800)}</div>`;
    else {
      const used = (o.noPrompt ? 0 : f * 2.4) + (o.lead ? OT * 1.6 + p : 0);
      ans = `<div style="margin-top:${p * 0.5}px">${rows(nRows(H - 2 * p - used, lh), lh, '#9fb0c4', { refAt: o.refAt || [2, 7, 12], cls: 'ar', refW: P(0.3, 0.42) })}</div>`;
    }
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.035}px;box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 0 0 3px #2f4664;overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box">${field}${lead}${ans}</div>`;
  }

  // a legal search page: title band, query field, one result in the middle
  const lens = (s, c) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40"><circle cx="17" cy="17" r="11" fill="none" stroke="${c}" stroke-width="4.5"/><path d="M25 25 L36 36" stroke="${c}" stroke-width="5" stroke-linecap="round"/></svg>`;
  function srchHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.06, f = OT, bandH = f * 2.1;
    const res = o.result ?? 'Case not found', rc = o.rc || '#c24141';
    return `<div style="position:relative;width:${W}px;height:${H}px;background:#E9EEF4;border-radius:${Math.min(W, H) * 0.035}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal">
      <div style="height:${bandH}px;background:${UI};display:flex;align-items:center;padding:0 ${p}px">${tx(o.title || 'Legal research', f, TXT, 800)}</div>
      <div style="margin:${p * 0.8}px ${p}px 0;display:flex;align-items:center;gap:${f * 0.4}px;background:#fff;border:${Math.max(3, f * 0.08)}px solid #9fb0c4;border-radius:${f * 0.3}px;padding:${f * 0.4}px ${f * 0.5}px">
        <div style="flex:1;min-height:${f * 1.2}px">${tx(`<span class="qt" data-s="${o.query || 'Case name · Case no.'}"></span><span class="crt" style="color:#3b5f8a">|</span>`, f, INK, 700)}</div>
        <div style="flex:none;width:${f * 1.5}px;height:${f * 1.5}px;border-radius:${f * 0.25}px;background:#3b5f8a;display:grid;place-items:center">${lens(f, '#fff')}</div></div>
      <div class="res" style="position:absolute;left:${p}px;right:${p}px;top:${bandH + f * 2.6 + p * 1.2}px;bottom:${p}px;border:${Math.max(3, f * 0.08)}px dashed #b8c6d8;border-radius:${f * 0.4}px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:${f * 0.3}px;text-align:center">
        ${lens(Math.min(W, H) * P(0.16, 0.11), '#b8c6d8')}${tx(res, f * P(1.35, 1.1), rc, 800)}</div></div>`;
  }

  // close-up of a citation: a few lines, the gold reference, a few lines
  function zoomHtml(W, H, o = {}) {
    const p = Math.min(W, H) * 0.08, lh = OT * 1.1;
    const mid = `<span style="display:inline-block;background:${REF};border-radius:${OT * 0.25}px;padding:${OT * 0.3}px ${OT * 0.55}px">${tx(o.chip, OT * P(1.22, 1.4), INK, 800)}</span>`;
    const k = Math.max(1, Math.floor((H - 2 * p - OT * 4) / 2 / lh));
    return `<div style="position:relative;width:${W}px;height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.035}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between">
      <div>${rows(k, lh, '#9fb0c4', { para: 99 })}</div><div style="text-align:center">${mid}</div><div>${rows(k, lh, '#9fb0c4', { para: 99 })}</div></div>`;
  }

  // an envelope with one addressee
  function envHtml(W, H, to_) {
    return `<div style="position:relative;width:${W}px;height:${H}px;background:#fbf8f1;border-radius:${H * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal">
      <svg style="position:absolute;inset:0" width="${W}" height="${H}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0 L50 40 L100 0" fill="none" stroke="#d8cfbd" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>
      <div style="position:absolute;right:${W * 0.05}px;top:${H * 0.07}px;width:${H * 0.16}px;height:${H * 0.2}px;border:3px dashed ${REF};background:#f4e6c6"></div>
      <div style="position:absolute;left:${W * 0.1}px;right:${W * 0.08}px;top:${H * P(0.46, 0.3)}px">${tx(to_, OT * P(1.4, 1.2), NAVY, 800)}<div style="margin-top:${OT * 0.35}px;height:${OT * 0.3}px;width:60%;border-radius:${OT}px;background:#d8cfbd"></div></div></div>`;
  }

  // ------------------------------------------------------------ binding: every card animates through a small set of props
  const DEF = { ty: 1, a: 1, r: 1, ld: 0, del: 0 };
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { props: { ...DEF, ...props } }), n = it.node;
    const q = n.querySelector('.qt'), qs = q ? q.dataset.s : '', crt = n.querySelector('.crt'), ar = [...n.querySelectorAll('.ar')], res = [...n.querySelectorAll('.res')];
    const lead = n.querySelector('.lead'), gone = [...n.querySelectorAll('.gone')];
    it.fn = (t, st) => {
      if (q) { const k = Math.round(qs.length * Math.min(1, Math.max(0, st.ty))); if (q.textContent.length !== k) q.textContent = qs.slice(0, k); crt.style.opacity = st.ty < 1 ? 1 : 0; }
      ar.forEach((r, i) => { r.style.opacity = 0.12 + 0.88 * Math.min(1, Math.max(0, st.a * (ar.length + 1) - i)); });
      res.forEach(r => { r.style.opacity = st.r; });
      if (lead) { lead.style.borderLeft = `${OT * 0.2}px solid rgba(242,184,75,${st.ld})`; lead.style.paddingLeft = `${OT * 0.35 * st.ld}px`; lead.firstChild.style.color = mixC('#F1F5F9', '#F2B84B', st.ld); }
      gone.forEach(g => { g.style.opacity = 1 - st.del; });
    };
    return it;
  }
  // cards sit beside the people: right half on the laptop (over the screen or desk), middle band on the phone
  const CARD = P([44, 58], [90, 42]), CXY = P([72, 43], [50, 42]);
  const paper = (o = {}, props = {}, box = CARD, xy = CXY) => mk(paperHtml(...BX(...box), o), xy, props);
  const ai = (o = {}, props = {}, box = CARD, xy = CXY) => mk(aiHtml(...BX(...box), o), xy, props);
  const srch = (o = {}, props = {}, box = CARD, xy = CXY) => mk(srchHtml(...BX(...box), o), xy, props);
  const zoom = (o = {}, box = P([44, 46], [90, 34]), xy = CXY) => mk(zoomHtml(...BX(...box), o), xy);
  const typeIn = (it, t, d) => { set(it, t, { ty: 0 }); to(it, t + 0.05, d, { ty: 1 }, 'linear'); };
  const find = (it, t, d = 0.8) => { set(it, t, { ty: 0, r: 0 }); to(it, t + 0.05, d, { ty: 1 }, 'linear'); to(it, t + d + 0.25, 0.3, { r: 1 }, 'out'); };

  // the six invented cases: six empty folders that rise, get a red cross, and vanish
  function folders(y) {
    const w = P(1.5, 1.05), gap = P(1.9, 1.26), fw = w * U;
    return Array.from({ length: 6 }, (_, i) => {
      const it = el(`<div style="position:relative;width:${fw}px;height:${fw * 0.8}px"><svg width="${fw}" height="${fw * 0.8}" viewBox="0 0 50 40" style="filter:drop-shadow(0 6px 14px rgba(0,0,0,.45))"><path d="M2 7 Q2 3 6 3 H18 L22 8 H44 Q48 8 48 12 V34 Q48 38 44 38 H6 Q2 38 2 34Z" fill="rgba(246,240,226,.93)" stroke="${REF}" stroke-width="2.6" stroke-dasharray="5 3"/></svg>
        <svg class="x" width="${fw}" height="${fw * 0.8}" viewBox="0 0 50 40" style="position:absolute;left:0;top:0;opacity:0"><path d="M15 12 L35 34 M35 12 L15 34" stroke="#d93a3a" stroke-width="5" stroke-linecap="round"/></svg></div>`,
        { u: (i - 2.5) * gap, v: (0.5 - y / 100) * VH, z: ++zc, props: { x: 0 } });
      const xs = it.node.querySelector('.x'); it.fn = (t, st) => { xs.style.opacity = st.x; };
      return it;
    });
  }
  const showFolders = (fs, t, tx_, tOut) => {
    fs.forEach((f, i) => { fadeIn(f, t + i * 0.12, 0.45, { shift: [0, -0.5] }); to(f, tx_ + i * 0.1, 0.25, { x: 1 }); fadeOut(f, tOut + i * 0.08, 0.4, { shift: [0, 0.6] }); });
  };

  // ============================================================== THE NUMBER  open1-open4  (pic01: the judge alone)
  const p01a = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.48, fy: 0.5 }));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('place1') - 0.5, P({ zm: 1.12, fx: 0.5, fy: 0.42 }, { zm: 1.1, fx: 0.48, fy: 0.42 }));
  showFolders(folders(P(60, 60)), S('open1') + 0.3, F('open1', 0.75), S('open2') + 0.6);
  shot(S('open1'), [cap('Six court cases. Not one was real.', GOLD)]);
  const cAI = cap('A chatbot made them up.', GOLD), cGave = cap('Two lawyers gave them to a judge.');
  shot(S('open2') - 0.1, [cAI]); swap(F('open2', 0.5), cAI, cGave);
  shot(S('open3') - 0.1, [cap('The judge looked. Several were not found.', RED)]);
  shot(S('open4') - 0.1, [cap('The Cases That Did Not Exist', TXT, { pre: 'A true story', size: CAP * 1.12 })]);

  // ============================================================== A SMALL LAW FIRM  place1-place5
  const p02 = scene(S('place1') - 0.5, pic('02', P({ zm: 1.08, fx: 0.45, fy: 0.42 }, { zm: 1, fx: 0.42, fy: 0.5 })));
  drift(p02, S('place1'), E('place2') - S('place1'), P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.58, fy: 0.5 }));
  const cFly = cap('El Salvador → New York'), cKnee = cap('A serving cart hit his knee, he says', RED);
  shot(S('place1') - 0.2, [cFly]); swap(F('place1', 0.42), cFly, cKnee);
  const claim = paper({ title: 'New York court', big: 'Passenger v. Avianca', bigSize: 1.25, seal: true });
  shot(S('place2') - 0.1, [claim, cap('2022: he takes the airline to court', GOLD)]);
  const p04a = scene(S('place3') - 0.4, pic('04', P({ zm: 1.04, fx: 0.48, fy: 0.45 }, { zm: 1, fx: 0.37, fy: 0.5 })));
  drift(p04a, S('place3'), dur('place3'), P({ zm: 1.14, fx: 0.52, fy: 0.42 }, { zm: 1, fx: 0.37, fy: 0.5 }));
  if (K.portrait) move(p04a, F('place3', 0.4), 1.3, { fx: 0.66 });
  const cWork = cap('One lawyer does the research'), cSigns = cap('His colleague signs the papers', MINT), cNot = cap('The first may not work in this court', RED);
  shot(S('place3') - 0.1, [cWork]); swap(F('place3', 0.4), cWork, cSigns); swap(F('place3', 0.7), cSigns, cNot);
  if (K.portrait) move(p04a, F('place3', 0.7), 1.0, { fx: 0.4 });
  const obj = paper({ title: 'The airline replies', big: 'Too late to sue', bigCol: '#b23b3b' });
  shot(S('place4') - 0.1, [obj, cap('January 2023', GOLD)]);
  const p09a = scene(S('place5') - 0.4, pic('09', P({ zm: 1.12, fx: 0.47, fy: 0.4 }, { zm: 1.08, fx: 0.47, fy: 0.42 })));
  drift(p09a, S('place5'), dur('place5') + 0.6, P({ zm: 1.2, fx: 0.47, fy: 0.38 }, { zm: 1.14, fx: 0.47, fy: 0.4 }));
  const s1 = srch({ title: "The firm's search service", query: 'Cases from this court', result: 'Very few results', rc: '#8a5a1a' }, { ty: 0, r: 0 });
  const cFew = cap('Few cases from this court');
  shot(S('place5') - 0.1, [s1]); find(s1, S('place5') + 0.5, 1.0); add(F('place5', 0.5), cFew);

  // ============================================================== THE CHAT BOX  chat1-chat6  (pic06 discovery, pic09 doubt)
  const p06a = scene(S('chat1') - 0.4, pic('06', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.45, fy: 0.5 })));
  drift(p06a, S('chat1'), dur('chat1'), P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.04, fx: 0.45, fy: 0.45 }));
  const cNew = cap('A new website: ChatGPT', GOLD), cSE = cap('“Like a super search engine”');
  shot(S('chat1') - 0.1, [cNew]); swap(F('chat1', 0.5), cNew, cSE);
  move(p06a, S('chat2') - 0.3, 1.2, P({ zm: 1.16, fx: 0.62, fy: 0.45 }, { zm: 1.04, fx: 0.72, fy: 0.45 }));
  const c1 = ai({ prompt: 'Find cases that help my side.' }, { ty: 0, a: 0 });
  shot(S('chat2'), [c1]); typeIn(c1, S('chat2') + 0.4, 1.6);
  const c2 = ai({ prompt: 'Show me more cases.' }, { ty: 0, a: 0 });
  shot(S('chat3') - 0.15, [c2], { d: 0.15, scale: 0 }); typeIn(c2, S('chat3') + 0.1, 0.9);
  to(c2, S('chat4') + 0.1, 2.6, { a: 1 }, 'linear');
  const cReal = cap('It all sounds real.', GOLD);
  add(F('chat4', 0.5), cReal);
  drop(F('chat4', 0.72), c2);
  move(p06a, F('chat4', 0.72), 1.2, P({ zm: 1.18, fx: 0.42, fy: 0.42 }, { zm: 1.12, fx: 0.43, fy: 0.42 }));
  const p09b = scene(S('chat5') - 0.4, pic('09', P({ zm: 1.08, fx: 0.52, fy: 0.42 }, { zm: 1.04, fx: 0.47, fy: 0.45 })));
  const s2 = srch({ title: 'Legal research' }, { ty: 0, r: 0 });
  const cCant = cap('He cannot find it.', RED);
  shot(S('chat5') - 0.1, [s2]); find(s2, S('chat5') + 0.2, 1.0); add(F('chat5', 0.55), cCant);
  shot(S('chat6') - 0.25, [cap('He uses it anyway.', RED)]);
  // YOUR TURN: slow push onto his face and the hand above the keyboard
  move(p09b, S('chat6') - 0.2, 1.0, P({ zm: 1.12, fx: 0.47, fy: 0.42 }, { zm: 1.08, fx: 0.47, fy: 0.42 }));
  drift(p09b, S('turn'), S('court1') - S('turn') - 0.5, P({ zm: 1.3, fx: 0.47, fy: 0.4 }, { zm: 1.24, fx: 0.47, fy: 0.4 }));
  shot(S('turn') - 0.1, [cap('The case will not open.<br>What would you do?', TXT, { pre: 'Your turn', size: CAP * 1.05 })]);

  // ============================================================== THE COURT  court1-court5
  const p10 = scene(S('court1') - 0.5, pic('10', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.48, fy: 0.5 })));
  drift(p10, S('court1'), dur('court1'), P({ zm: 1.16, fx: 0.55, fy: 0.55 }, { zm: 1.1, fx: 0.52, fy: 0.5 }));
  const cMar = cap('1 March: the papers go to the judge', GOLD), cNoRead = cap('He signs without reading the cases.', RED);
  shot(S('court1') - 0.2, [cMar]); swap(F('court1', 0.45), cMar, cNoRead);
  const p11 = scene(S('court2') - 0.4, pic('11', P({ zm: 1.04, fx: 0.5, fy: 0.45 }, { zm: 1, fx: 0.42, fy: 0.5 })));
  drift(p11, S('court2'), dur('court2') * 0.55, P({ zm: 1.12, fx: 0.52, fy: 0.42 }, { zm: 1, fx: 0.62, fy: 0.5 }));
  shot(S('court2') - 0.1, [cap('Airline’s lawyers: “We cannot find these cases.”', RED)]);
  const p06b = scene(F('court2', 0.56), pic('06', P({ zm: 1.3, fx: 0.42, fy: 0.38 }, { zm: 1.2, fx: 0.43, fy: 0.4 })));
  drift(p06b, F('court2', 0.56), dur('court2') * 0.45, P({ zm: 1.36, fx: 0.42, fy: 0.38 }, { zm: 1.26, fx: 0.43, fy: 0.4 }));
  shot(F('court2', 0.56), [cap('He thinks: the chatbot found them somewhere')]);
  const p01b = scene(S('court3') - 0.4, pic('01', P({ zm: 1.2, fx: 0.5, fy: 0.36 }, { zm: 1.1, fx: 0.47, fy: 0.4 })));
  drift(p01b, S('court3'), dur('court3') + 0.5, P({ zm: 1.28, fx: 0.5, fy: 0.34 }, { zm: 1.16, fx: 0.47, fy: 0.38 }));
  shot(S('court3') - 0.1, [cap('April: “Send copies of the cases.”', GOLD)]);
  const p04b = scene(S('court4') - 0.4, pic('04', P({ zm: 1.18, fx: 0.56, fy: 0.4 }, { zm: 1.06, fx: 0.64, fy: 0.45 })));
  drift(p04b, S('court4'), dur('court4'), P({ zm: 1.24, fx: 0.52, fy: 0.4 }, { zm: 1.06, fx: 0.42, fy: 0.45 }));
  const cHol = cap('Their letter: “One lawyer is on holiday.”'), cFalse = cap('The judge later found this was false.', RED);
  shot(S('court4') - 0.1, [cHol]); swap(F('court4', 0.6), cHol, cFalse);
  const p14a = scene(S('court5') - 0.4, pic('14', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.47, fy: 0.5 })));
  drift(p14a, S('court5'), dur('court5'), P({ zm: 1.12, fx: 0.48, fy: 0.42 }, { zm: 1.06, fx: 0.45, fy: 0.45 }));
  const cPieces = cap('25 April: only pieces of the cases', GOLD), cNob = cap('Still nobody tells the truth.', RED);
  shot(S('court5') - 0.1, [cPieces]); swap(F('court5', 0.55), cPieces, cNob);

  // ============================================================== THE TRUTH  rev1-rev7
  const p01c = scene(S('rev1') - 0.4, pic('01', P({ zm: 1.32, fx: 0.47, fy: 0.3 }, { zm: 1.26, fx: 0.47, fy: 0.32 })));
  drift(p01c, S('rev1'), dur('rev1') + 0.5, P({ zm: 1.4, fx: 0.47, fy: 0.3 }, { zm: 1.32, fx: 0.47, fy: 0.32 }));
  shot(S('rev1') - 0.1, [cap('4 May: “Explain these cases.”', GOLD)]);
  const p14b = scene(S('rev2') - 0.4, pic('14', P({ zm: 1.22, fx: 0.46, fy: 0.36 }, { zm: 1.1, fx: 0.45, fy: 0.4 })));
  drift(p14b, S('rev2'), dur('rev2'), P({ zm: 1.3, fx: 0.46, fy: 0.34 }, { zm: 1.16, fx: 0.45, fy: 0.38 }));
  const cTruth = cap('25 May: the truth comes out', GOLD), cGPT = cap('The cases came from ChatGPT.', GOLD);
  shot(S('rev2') - 0.1, [cTruth]); swap(F('rev2', 0.45), cTruth, cGPT);
  // flashback: the lawyer asks the chatbot if the case is real
  const p06c = scene(S('rev3') - 0.4, pic('06', P({ zm: 1.08, fx: 0.55, fy: 0.45 }, { zm: 1, fx: 0.45, fy: 0.5 })));
  const qa1 = ai({ prompt: 'Is this case real?', yes: 'Yes.', f: OT * 1.15 }, { ty: 0, r: 0 });
  shot(S('rev3') - 0.1, [qa1]); typeIn(qa1, S('rev3') + 0.2, 1.2); set(qa1, F('rev3', 0.62), { r: 1 });
  const p14c = scene(S('rev4') - 0.4, pic('14', P({ zm: 1.28, fx: 0.47, fy: 0.33 }, { zm: 1.16, fx: 0.46, fy: 0.36 })));
  drift(p14c, S('rev4'), dur('rev4'), P({ zm: 1.36, fx: 0.46, fy: 0.32 }, { zm: 1.22, fx: 0.45, fy: 0.35 }));
  shot(S('rev4') - 0.1, [cap('The judge: its reasoning is “gibberish”', RED)]);
  const p19 = scene(S('rev5') - 0.4, pic('19', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.5 })));
  drift(p19, S('rev5'), dur('rev5'), P({ zm: 1.06, fx: 0.48, fy: 0.45 }, { zm: 1, fx: 0.36, fy: 0.5 }));
  shot(S('rev5') - 0.1, [cap('They admit: six cases do not exist.', RED)]);
  move(p19, S('rev6') - 0.2, E('rev7') - S('rev6') + 0.6, P({ zm: 1.26, fx: 0.42, fy: 0.38 }, { zm: 1.14, fx: 0.42, fy: 0.42 }));
  const cHear = cap('At the hearing, he tells the judge:');
  shot(S('rev6') - 0.1, [cHear]);
  shot(S('rev7') - 0.2, [cap('“I just never thought it could be made up.”', TXT, { size: CAP * 1.1 })]);

  // ============================================================== HOW IT ENDED  end1-end4
  const p20a = scene(S('end1') - 0.5, pic('20', P({ zm: 1.04, fx: 0.55, fy: 0.42 }, { zm: 1, fx: 0.78, fy: 0.5 })));
  drift(p20a, S('end1'), E('end2') - S('end1'), P({ zm: 1.1, fx: 0.5, fy: 0.42 }, { zm: 1, fx: 0.62, fy: 0.5 }));
  if (K.portrait) move(p20a, S('end2') - 0.2, 1.4, { fx: 0.28 });
  shot(S('end1') - 0.2, [cap('22 June: the judge gives his order', GOLD)]);
  const amt = put(`<div style="background:rgba(8,14,26,.82);border-radius:${MAC * 0.3}px;padding:${MAC * 0.25}px ${MAC * 0.6}px;box-shadow:0 14px 40px rgba(0,0,0,.45);text-align:center">${tx('$5,000', MAC * P(1.7, 1.4), GOLD, 800)}</div>`, P([56, 20], [50, 62]));
  shot(S('end2') - 0.1, [amt, cap('The lawyers and their firm pay the court')]);
  const p10b = scene(S('end3') - 0.4, pic('10', P({ zm: 1.1, fx: 0.44, fy: 0.45 }, { zm: 1.04, fx: 0.47, fy: 0.45 })));
  drift(p10b, S('end3'), dur('end3'), P({ zm: 1.16, fx: 0.44, fy: 0.45 }, { zm: 1.1, fx: 0.47, fy: 0.45 }));
  const EB = P([34, 38], [88, 32]), EXY = P([80, 58], [50, 48]);
  const e1 = put(envHtml(...BX(...EB), 'To the passenger'), EXY), e2 = put(envHtml(...BX(...EB), 'To each judge named'), EXY);
  const cWrite = cap('They must also write letters');
  shot(S('end3') - 0.2, [e1, cWrite]);
  shot(F('end3', 0.5), [e2, cWrite], { d: 0.25, scale: 0 });
  const p20b = scene(S('end4') - 0.4, pic('20', P({ zm: 1.22, fx: 0.7, fy: 0.36 }, { zm: 1.1, fx: 0.8, fy: 0.42 })));
  drift(p20b, S('end4'), dur('end4'), P({ zm: 1.3, fx: 0.72, fy: 0.34 }, { zm: 1.16, fx: 0.8, fy: 0.4 }));
  const cAIok = cap('AI help is not wrong in itself'), cSigner = cap('The person who files it must check it.', GOLD);
  shot(S('end4') - 0.1, [cAIok]); swap(F('end4', 0.45), cAIok, cSigner);

  // ============================================================== WHAT WENT WRONG  trick1-trick3  (pic26: an office worker and her chatbot)
  const p26a = scene(S('trick1') - 0.4, pic('26', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 })));
  drift(p26a, S('trick1'), dur('trick1'), P({ zm: 1.08, fx: 0.48, fy: 0.45 }, { zm: 1.04, fx: 0.42, fy: 0.45 }));
  const cRight = cap('Words that sound right', GOLD), cFalse2 = cap('Sometimes those words are false.', RED);
  shot(S('trick1') - 0.1, [cRight]); swap(F('trick1', 0.5), cRight, cFalse2);
  move(p26a, S('trick2') - 0.3, 1.2, P({ zm: 1.18, fx: 0.6, fy: 0.5 }, { zm: 1.04, fx: 0.68, fy: 0.5 }));
  const rz1 = zoom({ chip: 'Case name · Case no.' });
  shot(S('trick2') - 0.1, [rz1, cap('It can even make up the proof.', GOLD)]);
  const qa2 = ai({ prompt: 'Are you sure?', yes: 'Yes.', f: OT * 1.15 }, { ty: 0, r: 0 });
  shot(S('trick3') - 0.2, [qa2]); typeIn(qa2, S('trick3') + 0.2, 0.8); set(qa2, F('trick3', 0.55), { r: 1 });

  // ============================================================== ONE REAL SOURCE  back1-back6 (imagined)
  const p06d = scene(S('back1') - 0.4, pic('06', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.45, fy: 0.5 })));
  drift(p06d, S('back1'), dur('back1'), P({ zm: 1.06, fx: 0.5, fy: 0.48 }, { zm: 1.04, fx: 0.45, fy: 0.48 }));
  shot(S('back1') - 0.1, [cap('Imagine: back at that desk', GOLD)]);
  move(p06d, S('back2') - 0.2, 1.2, P({ zm: 1.16, fx: 0.62, fy: 0.45 }, { zm: 1.04, fx: 0.72, fy: 0.45 }));
  const s5 = srch({ title: 'Free law website', result: 'No such case' }, { ty: 0, r: 0 });
  const cLook = cap('He looks it up in a free law website');
  shot(S('back2') - 0.1, [s5, cLook]); typeIn(s5, S('back2') + 0.8, 1.4);
  set(s5, S('back3') - 0.1, { r: 1 });
  swap(S('back3') - 0.1, cLook, cap('Nothing. The case is not there.', RED));
  const p09c = scene(S('back4') - 0.4, pic('09', P({ zm: 1.2, fx: 0.47, fy: 0.42 }, { zm: 1.14, fx: 0.47, fy: 0.42 })));
  drift(p09c, S('back4'), dur('back4'), P({ zm: 1.12, fx: 0.47, fy: 0.45 }, { zm: 1.08, fx: 0.47, fy: 0.45 }));
  const cStop = cap('This time he stops. He does not use it.', MINT);
  shot(S('back4') - 0.1, [cStop]);
  const p04c = scene(S('back5') - 0.5, pic('04', P({ zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1, fx: 0.38, fy: 0.5 })));
  drift(p04c, S('back5'), E('back6') - S('back5'), P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }));
  if (K.portrait) move(p04c, F('back5', 0.6), 1.2, { fx: 0.64 });
  shot(S('back5') - 0.2, [cap('“I cannot find this case. So I cannot use it.”')]);
  const cOne = cap('One search, in the real source', MINT), cNever = cap('The fake case never reaches the judge.', MINT);
  shot(S('back6') - 0.1, [cOne]); swap(F('back6', 0.48), cOne, cNever);

  // ============================================================== THE IDEA BEHIND IT  idea1-idea14
  const p01d = scene(S('idea1') - 0.6, pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.48, fy: 0.5 })));
  drift(p01d, S('idea1') - 0.6, dur('idea1') + 1.2, P({ zm: 1.06, fx: 0.5, fy: 0.45 }, { zm: 1.04, fx: 0.48, fy: 0.45 }));
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD)]);
  const p26b = scene(S('idea2') - 0.4, pic('26', P({ zm: 1.04, fx: 0.46, fy: 0.45 }, { zm: 1, fx: 0.4, fy: 0.5 })));
  drift(p26b, S('idea2'), E('idea3') - S('idea2'), P({ zm: 1.18, fx: 0.44, fy: 0.4 }, { zm: 1.12, fx: 0.42, fy: 0.42 }));
  const cConf = cap('Confabulation', GOLD, { pre: 'NIST, a US standards institute, calls it', size: CAP * P(1.25, 1.0) }), cMake = cap('Making things up, and sounding sure', GOLD);
  shot(S('idea2') - 0.1, [cConf]); swap(F('idea2', 0.6), cConf, cMake);
  const cLie = cap('It is not lying on purpose.'), cWords = cap('Words that sound right, even when false');
  shot(S('idea3') - 0.1, [cLie]); swap(F('idea3', 0.45), cLie, cWords);
  move(p26b, S('idea4') - 0.3, 1.2, P({ zm: 1.16, fx: 0.6, fy: 0.5 }, { zm: 1.04, fx: 0.68, fy: 0.5 }));
  const pas2 = ai({ noPrompt: true, lead: 'Here is the answer you need:', refAt: [3, 8] }, { a: 0 });
  shot(S('idea4') - 0.1, [pas2, cap('It sounds sure, so people believe it', GOLD)]);
  to(pas2, S('idea4') + 0.2, 2.4, { a: 1 }, 'linear'); to(pas2, F('idea4', 0.55), 0.5, { ld: 1 });
  const rz2 = zoom({ chip: 'Source · Page no.' });
  shot(S('idea5') - 0.1, [rz2, cap('It can invent its sources.', RED)]);
  const p01e = scene(S('idea6') - 0.4, pic('01', P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.04, fx: 0.48, fy: 0.45 })));
  drift(p01e, S('idea6'), dur('idea6'), P({ zm: 1.16, fx: 0.5, fy: 0.42 }, { zm: 1.1, fx: 0.48, fy: 0.42 }));
  const cCount = cap('NIST: hard to count'), cSixC = cap('In this one case: six fake cases', RED);
  shot(S('idea6') - 0.1, [cCount]); swap(F('idea6', 0.5), cCount, cSixC);
  showFolders(folders(P(60, 60)), F('idea6', 0.52), F('idea6', 0.72), E('idea6') - 0.7);
  // the three steps, as a short office story
  const p26c = scene(S('idea7') - 0.6, pic('26', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 })));
  drift(p26c, S('idea7'), dur('idea7') + 0.6, P({ zm: 1.06, fx: 0.48, fy: 0.48 }, { zm: 1.04, fx: 0.42, fy: 0.48 }));
  shot(S('idea7') - 0.1, [cap('At work, it happens in three steps', GOLD)]);
  move(p26c, S('idea8') - 0.3, 1.2, P({ zm: 1.16, fx: 0.6, fy: 0.5 }, { zm: 1.04, fx: 0.68, fy: 0.5 }));
  const im1 = ai({ prompt: 'Find me facts and sources.' }, { ty: 0, a: 0 });
  shot(S('idea8') - 0.1, [im1, cap('One: you ask a chatbot')]); typeIn(im1, S('idea8') + 0.5, 1.4);
  const im2 = ai({ prompt: 'Find me facts and sources.', lead: 'Here is the answer you need:', refAt: [2] }, { a: 0 });
  shot(S('idea9') - 0.1, [im2, cap('Two: it sounds sure', GOLD)]); to(im2, S('idea9') + 0.3, 2.2, { a: 1 }, 'linear'); to(im2, F('idea9', 0.6), 0.5, { ld: 1 });
  const wd = paper({ title: 'My report', insert: true }, { del: 1 });
  shot(S('idea10') - 0.1, [wd, cap('Three: you use it. Now it is yours.', RED)]); to(wd, S('idea10') + 0.4, 0.6, { del: 0 });
  const im3 = ai({ prompt: 'Find me facts and sources.', lead: 'Here is the answer you need:', refAt: [2] }, { ld: 1 });
  const cTone = cap('Warning sign: a very sure tone', GOLD);
  shot(S('idea11') - 0.1, [im3, cTone]);
  const s6 = srch({ title: 'The source', query: 'Source · Page no.', result: 'Will not open' }, { ty: 0, r: 0 });
  shot(F('idea11', 0.45), [s6, cap('Warning sign: a source you cannot open', RED)]); find(s6, F('idea11', 0.45) + 0.3, 0.8);
  const qa3 = ai({ prompt: 'Is this real?', yes: 'Yes.', f: OT * 1.15 }, { ty: 0, r: 0 });
  const cNotChk = cap('Asking the chatbot is not a check.', RED);
  shot(S('idea12') - 0.2, [qa3]); typeIn(qa3, S('idea12') + 0.3, 0.8); set(qa3, F('idea12', 0.3), { r: 1 }); add(F('idea12', 0.45), cNotChk);
  // the defence: two colleagues check the report against the real source
  const p32a = scene(S('idea13') - 0.4, pic('32', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.47, fy: 0.5 })));
  drift(p32a, S('idea13'), E('idea14') - S('idea13'), P({ zm: 1.16, fx: 0.5, fy: 0.42 }, { zm: 1, fx: 0.5, fy: 0.5 }));
  shot(S('idea13') - 0.1, [cap('Look up the name, the number and the quote in the real source', MINT)]);
  const cNoUse = cap('Cannot find it? Do not use it.', MINT), cResp = cap('The person who signs answers for it.', GOLD);
  shot(S('idea14') - 0.1, [cNoUse]); swap(F('idea14', 0.48), cNoUse, cResp);

  // ============================================================== REMEMBER  close1-close4  (pic32, the camera pulls back)
  const p32b = scene(S('close1') - 0.4, pic('32', P({ zm: 1.22, fx: 0.5, fy: 0.4 }, { zm: 1, fx: 0.52, fy: 0.5 })));
  drift(p32b, S('close1'), K.lesson.T - S('close1'), P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.46, fy: 0.5 }));
  shot(S('close1') - 0.1, [cap('So remember this story')]);
  shot(S('close2') - 0.1, [cap('An answer that sounds sure is not proof.', GOLD)]);
  shot(S('close3') - 0.1, [cap('Not in the real source? Do not use it.', MINT)]);
  shot(S('close4') - 0.1, [cap('Stop. Check another way. Tell someone.')]);
  shot(E('close4') + 0.3, [cap('An answer that sounds sure is not proof.', GOLD, { size: CAP * 1.15 })]);
}
