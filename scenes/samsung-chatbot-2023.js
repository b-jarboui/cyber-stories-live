// samsung-chatbot-2023 "The Chat Box". Story: lessons/samsung-chatbot-2023/scenes-chatgpt-v2.md (rule 14: illustrated scenes).
// Every beat plays on a ChatGPT picture (web/art/samsung-chatbot-2023/picNN.png, see pictures.md) filling the frame, with a slow push-in or pan.
// The chat box, the code, the memo and the numbers sit on top, one at a time. Every fact is press-reported, so the captions say "reports say" too.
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
  const IA = 1672 / 941;
  let pz = 5, curPic = null;
  function pic(n, init) {
    const W = VW * U, H = VH * U;
    const it = el(`<div style="position:relative;width:${W}px;height:${H}px;overflow:hidden;background:${BG}"><img src="${K.art}samsung-chatbot-2023/pic${n}.png" decoding="sync" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, dy: P(0, 0.3), ...init } });   // phone: dy lifts the faces into the top third, cards go below them
    const img = it.node.querySelector('img');
    it.fn = (t, st) => {
      const iw = Math.max(W, H * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(W - iw, W / 2 - st.fx * iw)), y = Math.min(0, Math.max(H - ih, H / 2 - (st.fy + st.dy) * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  function scene(t, it, d = 0.5) { shot(t, []); fadeIn(it, t, d); if (curPic) fadeOut(curPic, t + d + 0.02, 0.05); curPic = it; return it; }   // a cut clears the overlays
  const move = (it, t, d, p) => to(it, t, d, p, 'smooth');
  const drift = (it, t, d, p) => to(it, t, d, p, 'linear');
  const Z = (lz, lx, ly, pzm, px_, py) => P({ zm: lz, fx: lx, fy: ly }, { zm: Math.max(pzm, 1.3), fx: px_, fy: py });   // laptop crop, phone crop (zoom 1.3+ so the face can rise to the top third)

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
  // R = right of the faces, C = low centre, SCR = on the monitor of pic04; phone: always the middle band, under the faces
  const POS = {
    R: [P([34, 44], [86, 24]), P([79, 38], [50, 58])],
    C: [P([42, 24], [86, 24]), P([50, 68], [50, 58])],
    M: [P([38, 40], [86, 24]), P([78, 44], [50, 59])],      // the memo: wider on the laptop, beside his face
    SCR: [P([44, 41], [88, 33]), P([62, 47.5], [50, 54])],
    MON: [P([27, 46], [88, 33]), P([82, 40], [50, 54])],     // pic06: on his monitor
  };
  const DEF = { ty: 1, a: 1, pst: 1, pr: 0, bug: 0, mn: 0, st: 0 };
  function mk(html, xy, props = {}) {
    const it = put(html, xy, { props: { ...DEF, ...props } }), n = it.node;
    const q = n.querySelector('.qt'), qs = q ? q.dataset.s : '', crt = n.querySelector('.crt');
    const ar = [...n.querySelectorAll('.ar')], cd = [...n.querySelectorAll('.cd')], bug = [...n.querySelectorAll('.bug')], btn = [...n.querySelectorAll('.btn')];
    const wv = [...n.querySelectorAll('.wv')], mn = [...n.querySelectorAll('.mn')], stp = [...n.querySelectorAll('.stp')];
    it.fn = (t, s) => {
      if (q) { const k = Math.round(qs.length * Math.min(1, Math.max(0, s.ty))); if (q.textContent.length !== k) q.textContent = qs.slice(0, k); crt.style.opacity = s.ty < 1 ? 1 : 0; }
      ar.forEach((r, i) => { r.style.opacity = Math.min(1, Math.max(0, s.a * (ar.length + 1) - i)); });
      cd.forEach(e => { e.style.opacity = s.pst; e.style.transform = `translateY(${(1 - s.pst) * 12}px)`; });
      bug.forEach(e => { e.style.opacity = s.bug; });
      btn.forEach(e => { e.style.background = s.pr > 0.5 ? '#b98f3e' : GOLD; e.style.transform = `scale(${1 - 0.12 * Math.min(1, s.pr)})`; });
      wv.forEach(e => { e.style.opacity = 1 - s.mn; });
      mn.forEach(e => { e.style.opacity = s.mn; });
      stp.forEach(e => { e.style.opacity = Math.min(1, s.st * 1.5); e.style.transform = `translate(-50%,-50%) rotate(-8deg) scale(${1.6 - 0.6 * Math.min(1, s.st)})`; });
    };
    return it;
  }
  // ink lines of code: coloured bars with indents (no readable code); one red line is the bug
  function codeRows(n, lh, bugAt = -1) {
    let seed = 11, s = '';
    const R = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const cols = ['#7EC4E0', '#C9A0E8', '#9fb0c4', '#E8C27E', '#9fb0c4'];
    for (let i = 0; i < n; i++) {
      const ind = [0, 1, 2, 2, 1, 2, 3, 1][i % 8] * lh * 0.9, m = 1 + Math.floor(R() * 3); let segs = '';
      for (let j = 0; j < m; j++) segs += `<i style="flex:0 0 ${12 + R() * 22}%;height:${lh * 0.34}px;border-radius:${lh}px;background:${i === bugAt ? '#FF8A80' : cols[(i + j) % cols.length]}"></i>`;
      s += `<div style="position:relative;display:flex;align-items:center;gap:${lh * 0.3}px;height:${lh}px;padding-left:${ind}px;${i === bugAt ? `background:rgba(255,138,128,.14);border-radius:${lh * 0.2}px` : ''}">${segs}</div>`;
    }
    return s;
  }
  // the chat box: title bar, optional pasted code / answer lines / one big reply, the input field at the bottom with SEND
  function chat(o = {}, at = 'SCR', props = {}) {
    const [box, xy] = POS[at], [W, H] = BX(...box), p = OT * 0.5, f = OT, hb = OT * 1.7;
    const fieldH = f * 2.1, bodyH = H - hb - fieldH - p * 3;
    const lh = Math.max(OT * 0.62, bodyH / 9);
    let body = '';
    if (o.code) {
      const n = Math.max(3, Math.floor((bodyH - p) / lh));
      body += `<div class="cd" style="position:relative;background:#13233a;border-radius:${f * 0.25}px;padding:${p * 0.6}px ${p}px;height:${n * lh}px;overflow:hidden">${codeRows(n, lh, o.bugAt ?? Math.floor(n / 2))}
        ${o.bugTag ? `<div class="bug" style="position:absolute;right:${p}px;top:${(o.bugAt ?? Math.floor(n / 2)) * lh + p * 0.6 + lh / 2}px;transform:translateY(-50%);background:#c24141;border-radius:${f * 0.3}px;padding:${f * 0.1}px ${f * 0.4}px">${tx(o.bugTag, f, '#fff', 800)}</div>` : ''}</div>`;
    }
    if (o.ans) {
      const n = Math.max(2, Math.floor(bodyH / lh) - 1);
      let r = ''; for (let i = 0; i < n; i++) r += `<div class="ar" style="height:${lh * 0.34}px;width:${i % 4 === 3 ? 50 : 88 - (i * 9) % 24}%;margin:${lh * 0.33}px 0;border-radius:${lh}px;background:#9fb0c4"></div>`;
      body += `<div style="display:flex;gap:${p}px;align-items:flex-start"><div style="flex:none;width:${f * 1.1}px;height:${f * 1.1}px;border-radius:50%;background:${MINT};margin-top:${lh * 0.2}px"></div><div style="flex:1">${r}</div></div>`;
    }
    if (o.big) body += `<div class="ar" style="height:100%;display:flex;align-items:center;justify-content:center;text-align:center">${tx(o.big, o.bigSize || f * P(1.5, 1.1), o.bigCol || TXT, 800, 'text-wrap:balance')}</div>`;
    const html = `<div style="position:relative;width:${W}px;height:${H}px;background:${UI};border-radius:${Math.min(W, H) * 0.04}px;box-shadow:0 18px 50px rgba(0,0,0,.55),inset 0 0 0 3px #2f4664;overflow:hidden;white-space:normal;display:flex;flex-direction:column">
      <div style="flex:none;height:${hb}px;background:#192a40;display:flex;align-items:center;gap:${f * 0.4}px;padding:0 ${p * 1.4}px"><div style="flex:none;width:${f * 0.8}px;height:${f * 0.8}px;border-radius:50%;background:${MINT}"></div>${tx(o.title || 'Chatbot', f, SEC, 700)}</div>
      <div style="flex:1;min-height:0;padding:${p}px ${p * 1.4}px;overflow:hidden">${body}</div>
      <div style="flex:none;margin:0 ${p * 1.4}px ${p * 1.2}px;display:flex;align-items:center;gap:${f * 0.4}px;background:#2c4462;border:${Math.max(2, f * 0.06)}px solid #3d5a7e;border-radius:${f * 0.35}px;padding:0 ${f * 0.3}px 0 ${f * 0.5}px;height:${fieldH}px;box-sizing:border-box">
        <div style="flex:1;min-width:0;overflow:hidden;white-space:nowrap">${tx(`<span class="qt" data-s="${o.prompt || ''}"></span><span class="crt" style="color:${GOLD}">|</span>`, f, TXT, 700, 'white-space:nowrap')}</div>
        <div class="btn" style="flex:none;padding:${f * 0.2}px ${f * 0.5}px;border-radius:${f * 0.3}px;background:${GOLD}">${tx(o.btn || 'Enter ↵', f * 0.9, INK, 800, 'white-space:nowrap')}</div></div></div>`;
    return mk(html, xy, props);
  }
  const typeIn = (it, t, d) => { set(it, t, { ty: 0 }); to(it, t + 0.05, d, { ty: 1 }, 'linear'); };
  const press = (it, t) => { to(it, t, 0.12, { pr: 1 }); to(it, t + 0.3, 0.2, { pr: 0 }); };
  const answer = (it, t, d) => { set(it, t, { a: 0 }); to(it, t + 0.05, d, { a: 1 }, 'linear'); };
  // a dark panel: small label, one big word or number, small line under it
  function amt(o, at = 'C', props = {}) {
    const [box, xy] = POS[at], [W, H] = BX(...box);
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;box-sizing:border-box;background:rgba(8,14,26,.86);border-radius:${Math.min(W, H) * 0.06}px;box-shadow:0 18px 50px rgba(0,0,0,.5);display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:${OT * 0.3}px;padding:${OT * 0.55}px;white-space:normal">
      ${o.l1 ? tx(o.l1, OT * 1.05, SEC, 700, 'text-wrap:balance') : ''}${tx(o.a, o.size || MAC * P(0.95, 0.78), o.c || GOLD, 800)}${o.l2 ? tx(o.l2, OT * 1.05, o.l2c || TXT, 700, 'text-wrap:balance') : ''}</div>`;
    return mk(html, xy, props);
  }
  const stampH = (s, c, f) => `<div class="stp" style="position:absolute;left:50%;top:60%;opacity:0;border:${f * 0.14}px solid ${c};border-radius:${f * 0.25}px;padding:${f * 0.15}px ${f * 0.5}px;background:rgba(255,255,255,.85);white-space:nowrap">${tx(s, f * 1.15, c, 800, 'letter-spacing:.05em')}</div>`;
  // a paper (the memo, the minutes): title, one big line, ink lines; optional stamp
  function paper(o, at = 'R', props = {}) {
    const [box, xy] = POS[at], [W, H0] = BX(...box), H = Math.round(H0 * P(1, 1.15)), p = Math.min(W, H) * 0.07, f = OT;
    let ink = ''; for (let i = 0; i < 10; i++) ink += `<div style="height:${f * 0.28}px;width:${i % 4 === 3 ? 55 : 92 - (i * 7) % 18}%;margin:${f * 0.32}px 0;border-radius:${f}px;background:#d6cfbf"></div>`;
    ink = ink.split('</div>').slice(0, 4).join('</div>') + '</div>';
    const html = `<div style="position:relative;width:${W}px;min-height:${H}px;background:${PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.55);overflow:hidden;white-space:normal;padding:${p}px;box-sizing:border-box;display:flex;flex-direction:column">
      <div style="border-bottom:${Math.max(3, f * 0.09)}px solid ${NAVY};padding-bottom:${f * 0.3}px">${tx(o.title, f * 1.05, NAVY, 800)}</div>
      ${o.big ? `<div style="margin-top:${f * 0.45}px;padding:${f * 0.2}px ${f * 0.45}px;border-left:${f * 0.22}px solid ${o.bigCol || '#b23b3b'};background:rgba(255,255,255,.45)">${tx(o.big, f * (o.bigSize || P(1.3, 1.15)), o.bigCol || '#b23b3b', 800, 'text-wrap:balance')}</div>` : ''}
      <div style="flex:1;margin:${f * 0.3}px 0">${ink}</div>
      ${o.stamp ? stampH(o.stamp, o.sc || '#b23b3b', OT) : ''}</div>`;
    return mk(html, xy, props);
  }
  // the meeting recording: a sound wave that turns into written minutes (prop mn)
  function recording(at = 'R') {
    const [box, xy] = POS[at], [W, H0] = BX(...box), H = Math.round(H0 * P(1, 1.15)), f = OT, p = OT * 0.6;
    let bars = ''; for (let i = 0; i < 26; i++) { const h = 18 + Math.abs(Math.sin(i * 1.7) * 60) + (i % 3) * 7; bars += `<i style="flex:1;height:${h}%;border-radius:${f}px;background:${MINT}"></i>`; }
    let ink = ''; for (let i = 0; i < 8; i++) ink += `<div style="height:${f * 0.28}px;width:${i % 4 === 3 ? 55 : 92 - (i * 7) % 18}%;margin:${f * 0.34}px 0;border-radius:${f}px;background:#d6cfbf"></div>`;
    const html = `<div style="position:relative;width:${W}px;height:${H}px;white-space:normal">
      <div class="wv" style="position:absolute;inset:0;background:${UI};border-radius:${Math.min(W, H) * 0.05}px;box-shadow:0 18px 50px rgba(0,0,0,.55);display:flex;flex-direction:column;padding:${p}px;box-sizing:border-box;gap:${p * 0.6}px">
        ${tx('Meeting recording', f, SEC, 700)}<div style="flex:1;display:flex;align-items:center;gap:${f * 0.14}px">${bars}</div></div>
      <div class="mn" style="position:absolute;inset:0;opacity:0;background:${PAPER};border-radius:${Math.min(W, H) * 0.03}px;box-shadow:0 18px 50px rgba(0,0,0,.55);padding:${p}px;box-sizing:border-box;overflow:hidden">
        <div style="border-bottom:${Math.max(3, f * 0.09)}px solid ${NAVY};padding-bottom:${f * 0.3}px">${tx('Meeting minutes', f * 1.1, NAVY, 800)}</div>${ink}</div></div>`;
    return mk(html, xy, { mn: 0 });
  }
  // one glowing page of text that travels into the server room (props: u, v, s)
  function chip(w) {
    const W = w * U, H = W * 0.7;
    let ink = ''; for (let i = 0; i < 5; i++) ink += `<div style="height:${H * 0.07}px;width:${i % 3 === 2 ? 55 : 88}%;margin:${H * 0.07}px 0;border-radius:${H}px;background:#7EC4E0"></div>`;
    return el(`<div style="width:${W}px;height:${H}px;box-sizing:border-box;padding:${H * 0.1}px ${W * 0.1}px;background:#13233a;border-radius:${H * 0.08}px;box-shadow:0 0 ${W * 0.25}px rgba(242,196,107,.85),0 0 0 ${Math.max(3, W * 0.015)}px ${GOLD}">${ink}</div>`, { u: 0, v: 0, z: ++zc });
  }

  // ============================================================== THE NUMBER  open1-open5  (pic01: the engineer at work)
  const p01a = pic('01', Z(1, 0.5, 0.5, 1.15, 0.42, 0.4));
  set(p01a, 0, { o: 1 }); curPic = p01a;
  drift(p01a, 0, S('open4') - 0.4, Z(1.12, 0.47, 0.42, 1.22, 0.42, 0.36));
  const a3 = amt({ a: '3 times', size: MAC * 1.3, l2: 'in less than three weeks', l2c: GOLD }, 'R');
  add(S('open1') - 0.3, a3);
  shot(S('open2') - 0.1, [cap(P('Workers at Samsung reportedly pasted company work into a chat box', 'Reportedly pasted into a chat box'))]);
  caps('open3', [[null, 'No theft has been shown', MINT], ['The workers sent', 'The workers sent the text themselves', GOLD]]);
  const p06o = scene(S('open4') - 0.4, pic('06', Z(1.05, 0.48, 0.45, 1.15, 0.45, 0.4)));
  drift(p06o, S('open4'), E('open5') - S('open4') + 2, Z(1.14, 0.46, 0.4, 1.22, 0.44, 0.36));
  caps('open4', [[null, P('Samsung has published no report of its own', 'No report from Samsung itself')], ['This story comes', P('This story comes from news reports', 'It comes from news reports'), GOLD]]);
  shot(S('open5') - 0.1, [cap('The Chat Box', TXT, { pre: 'A true story, as reported', size: CAP * 1.15 })]);

  // ============================================================== THE CHAT BOX  place1-place10  (pic01 desk, pic04 his screen, pic05 the Enter key)
  const p01b = scene(S('place1') - 0.6, pic('01', Z(1.25, 0.45, 0.42, 1.2, 0.4, 0.38)));
  drift(p01b, S('place1'), E('place2') - S('place1'), Z(1, 0.5, 0.5, 1.15, 0.36, 0.4));
  shot(S('place1') - 0.1, [amt({ l1: 'Samsung', a: 'Spring 2023' }, 'R')]);
  caps('place2', [[null, 'Samsung: a very big company'], ['One part of it', 'One part of it makes computer chips', GOLD]]);
  if (K.portrait) move(p01b, W_('place2', 'One part of it') - 0.2, 1.4, { zm: 1.35, fx: 0.2, fy: 0.88, dy: 0 });   // phone: onto the chip board
  const p04a = scene(S('place3') - 0.4, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04a, S('place3'), E('place4') - S('place3'), Z(1.03, 0.5, 0.5, 1.2, 0.3, 0.38));
  const gpt = chat({ title: 'ChatGPT', big: 'A new helper', bigCol: GOLD }, 'SCR', { a: 0 });
  shot(S('place3') - 0.1, [gpt, cap('A chatbot called ChatGPT', GOLD)]); answer(gpt, S('place3') + 0.4, 0.5);
  const hi = chat({ title: 'ChatGPT', prompt: 'Hello!', ans: 1 }, 'SCR', { ty: 0, a: 0 });
  shot(S('place4') - 0.1, [hi, cap('You type in a box, and it types back')]);
  typeIn(hi, S('place4') + 0.3, 1.2); press(hi, S('place4') + 1.6); answer(hi, S('place4') + 2.0, 1.8);
  const p01c = scene(S('place5') - 0.4, pic('01', Z(1.1, 0.48, 0.45, 1.2, 0.42, 0.38)));
  drift(p01c, S('place5'), E('place6') - S('place5'), Z(1.18, 0.5, 0.42, 1.28, 0.42, 0.36));
  const noBan = amt({ l1: 'Reports say', a: 'Not allowed', c: RED, l2: 'at Samsung, at first' }, 'R'), lift = amt({ l1: '11 March 2023', a: 'Ban lifted', c: MINT, l2: 'reports say' }, 'R');
  shot(S('place5') - 0.1, [noBan]); swap(W_('place5', 'Then, on the eleventh') - 0.1, noBan, lift);
  shot(S('place6') - 0.1, [cap(P('Chip engineers could now use it at work', 'Chip engineers may now use it at work'), MINT)]);
  const p04b = scene(S('place7') - 0.4, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04b, S('place7'), E('place10') - S('place7') - dur('place10') * 0.4, Z(1.04, 0.52, 0.5, 1.2, 0.3, 0.38));
  const code = chat({ title: 'My code', code: 1, bugTag: 'error' }, 'SCR', { bug: 0 });
  shot(S('place7') - 0.1, [code, cap('One report says: code with errors')]);
  to(code, S('place7') + 1.4, 0.4, { bug: 1 });
  const cBug = cap(P('An error in code is called a bug', 'That is called a bug'), GOLD); swap(W_('place7', 'That is called a bug') - 0.1, cur[1], cBug);
  const paste = chat({ code: 1, bugTag: 'error', prompt: 'Fix this.' }, 'SCR', { pst: 0, ty: 0, bug: 1 });
  shot(S('place9') - 0.1, [paste, cap(P('He copies the code and pastes it into the chat box', 'He pastes in the code'))]);
  to(paste, W_('place9', 'and pasted it') - 0.1, 0.5, { pst: 1 }); typeIn(paste, W_('place9', 'and pasted it') + 0.6, 1.2);
  const p05a = scene(S('place10') - 0.3, pic('05', Z(1, 0.5, 0.5, 1.15, 0.5, 0.45)));
  drift(p05a, S('place10'), dur('place10') * 0.4, Z(1.08, 0.52, 0.55, 1.2, 0.52, 0.48));
  shot(S('place10') - 0.1, [cap('Press Enter', GOLD, { size: CAP * 1.1 })]);
  const tAns = W_('place10', 'In a few seconds') - 0.3;
  const p04c = scene(tAns, pic('04', Z(1.03, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04c, tAns, E('place10') - tAns, Z(1.06, 0.48, 0.5, 1.2, 0.3, 0.38));
  const ans = chat({ title: 'ChatGPT', ans: 1, prompt: 'Fix this.' }, 'SCR', { a: 0 });
  shot(tAns + 0.1, [ans, cap('In a few seconds, an answer')]); answer(ans, tAns + 0.4, 1.8);
  swap(W_('place10', 'It feels quick') - 0.1, cur[1], cap('Quick and easy', MINT, { size: CAP * 1.1 }));

  // ============================================================== YOUR TURN  (pic05: the finger above Enter)
  const p05b = scene(S('turn') - 0.5, pic('05', Z(1, 0.5, 0.5, 1.15, 0.45, 0.45)));
  drift(p05b, S('turn'), E('turn') - S('turn') + 3.5, Z(1.3, 0.48, 0.62, 1.3, 0.5, 0.5));
  caps('turn', [[null, 'Now stop.', GOLD, { size: CAP * 1.1 }], ['Imagine this is you', P('Private work on your screen. A chat box open.', 'Private work. A chat box.')], ['What would you do', 'What would you do?', TXT, { pre: 'Your turn', size: CAP * 1.1 }]]);

  // ============================================================== THREE TIMES  act1-act4  (pic04, pic06 the second engineer, pic14 the meeting worker)
  const p04d = scene(S('act1') - 0.6, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04d, S('act1'), E('act2') - S('act1'), Z(1.04, 0.5, 0.5, 1.2, 0.3, 0.38));
  shot(S('act1') - 0.1, [cap(P('Here is what the reports say happened', 'What the reports say happened'), GOLD)]);
  const w1 = chat({ code: 1, prompt: 'Fix this.' }, 'SCR');
  shot(S('act2') - 0.1, [w1, cap(P('One worker: program code, and “fix it”', 'One worker: program code, to fix'))]);
  const p06a = scene(S('act3') - 0.4, pic('06', Z(1, 0.5, 0.5, 1.15, 0.45, 0.4)));
  drift(p06a, S('act3'), dur('act3') + 0.4, Z(1.08, 0.52, 0.48, 1.22, 0.45, 0.36));
  const w2 = chat({ code: 1, bugAt: -1, prompt: 'Fix this.' }, 'MON');
  shot(S('act3') - 0.1, [w2, cap(P('Another worker, reportedly: more program code', 'Another, reportedly: more code'))]);
  const p14a = scene(S('act4') - 0.4, pic('14', Z(1, 0.5, 0.5, 1.15, 0.4, 0.4)));
  drift(p14a, S('act4'), dur('act4') + 0.8, Z(1.08, 0.48, 0.48, 1.22, 0.4, 0.36));
  const rec = recording('R');
  shot(S('act4') - 0.1, [rec, cap(P('A third worker: a recording of a meeting', 'A third: a meeting recording'))]);
  to(rec, W_('act4', 'and asked for written') - 0.1, 0.6, { mn: 1 });
  swap(W_('act4', 'and asked for written') - 0.1, cur[1], cap('“Write the minutes for me”', GOLD));

  // ============================================================== WHERE IT GOES  rev1-rev7  (pic04 his screen, pic08 the empty server room)
  const p04e = scene(S('rev1') - 0.6, pic('04', Z(1.05, 0.55, 0.47, 1.2, 0.45, 0.4)));
  drift(p04e, S('rev1'), dur('rev1') + 0.6, Z(1.45, 0.62, 0.47, 1.4, 0.55, 0.42));
  shot(S('rev1') - 0.1, [cap('But where did the pasted text go?', GOLD, { size: CAP * 1.05 })]);
  const p08a = scene(S('rev2') - 0.4, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5, dy: 0 })));
  drift(p08a, S('rev2'), E('rev3') - S('rev2'), P({ zm: 1.22, fx: 0.5, fy: 0.52 }, { zm: 1.2, fx: 0.5, fy: 0.5, dy: 0 }));
  caps('rev2', [[null, 'Not a notebook on your desk'], ['It is a service', P('A service run by another company: OpenAI', 'Run by another company: OpenAI'), GOLD]]);
  const pg = chip(P(2.2, 2.6));
  const [gu, gv] = UV(50, P(52, 45));
  set(pg, S('rev3') - 0.1, { u: 0, v: -VH * P(0.08, 0.12), s: 1.2 }); fadeIn(pg, S('rev3') - 0.1, 0.3);
  to(pg, S('rev3') + 0.2, 3.2, { u: gu, v: gv, s: 0.45 }, 'smooth');
  cur = [...cur, pg];
  swap(S('rev3') - 0.1, cur[0], cap(P('Your words travel to that company’s computers', 'Your words go to its computers')));
  const p08b = scene(S('rev5') - 0.4, pic('08', P({ zm: 1.3, fx: 0.5, fy: 0.52 }, { zm: 1.25, fx: 0.5, fy: 0.5, dy: 0 })));
  drift(p08b, S('rev5'), E('rev7') - S('rev5'), P({ zm: 1.5, fx: 0.5, fy: 0.52 }, { zm: 1.45, fx: 0.5, fy: 0.5, dy: 0 }));
  shot(S('rev5') - 0.1, [amt({ l1: 'OpenAI’s own page, at that time', a: P('“Trainers may read conversations”', 'Trainers may read conversations'), size: MAC * P(0.7, 0.62), c: TXT }, 'C')]);
  caps('rev6', [[null, 'Did anyone steal the secrets?'], ['The reports do not say', 'The reports do not say so'], ['No theft', 'No theft has been shown', MINT]]);
  const memoA = paper({ title: 'Samsung memo, as reported', big: 'Hard to get back or delete' }, 'R');
  const memoB = paper({ title: 'Samsung memo, as reported', big: 'Could reach other users' }, 'R');
  shot(S('rev7') - 0.1, [memoA]); swap(W_('rev7', 'and could reach') - 0.1, memoA, memoB);

  // ============================================================== WHAT SAMSUNG DID  end1-end9  (pic09: the second engineer reads the memo)
  const p09a = scene(S('end1') - 0.5, pic('09', Z(1, 0.5, 0.5, 1.15, 0.45, 0.4)));
  drift(p09a, S('end1'), E('end2') - S('end1'), Z(1.1, 0.48, 0.45, 1.22, 0.45, 0.36));
  const cReact = cap('Reports say Samsung reacted', GOLD);
  shot(S('end1') - 0.1, [cReact]);
  (K.portrait ? (it => swap(W_('end1', 'It limited') - 0.1, cReact, it)) : (it => add(W_('end1', 'It limited') - 0.1, it)))(amt({ l1: 'Each question limited to', a: 'about 1 kilobyte', l2: 'a very small size' }, 'R'));
  const blk = amt({ l1: 'The warning', a: 'Blocked?', c: RED, l2: 'on the company network, if it happened again' }, 'R');
  shot(S('end2') - 0.1, [blk]);
  const p09b = scene(S('end4') - 0.4, pic('09', Z(1.15, 0.52, 0.45, 1.2, 0.47, 0.38)));
  drift(p09b, S('end4'), E('end8') - S('end4'), Z(1.22, 0.5, 0.4, 1.3, 0.47, 0.34));
  const m1 = paper({ title: 'Memo · reported 2 May 2023', big: 'To staff of one big division', bigCol: NAVY }, 'M');
  shot(S('end4') - 0.1, [m1]);
  const m2 = paper({ title: 'Memo · reported 2 May 2023', big: P('No public chatbots on company computers, phones or networks', 'No chatbots on company computers, phones, networks') }, 'M');
  shot(S('end5') - 0.1, [m2]);
  const m3 = paper({ title: 'Memo · reported 2 May 2023', big: P('Your own phone: no company information', 'Own phone: no company information') }, 'M');
  shot(S('end7') - 0.1, [m3]);
  const m4 = paper({ title: 'Memo · reported 2 May 2023', big: 'Breaking the rules could cost your job' }, 'M');
  shot(S('end8') - 0.1, [m4]);
  const p09c = scene(S('end9') - 0.4, pic('09', Z(1, 0.5, 0.5, 1.15, 0.45, 0.4)));
  drift(p09c, S('end9'), dur('end9') + 0.5, Z(1.06, 0.5, 0.48, 1.2, 0.45, 0.38));
  caps('end9', [[null, 'News reports: a temporary ban', GOLD], ['and said Samsung', P('Samsung was building safer tools of its own', 'Samsung: building safer tools'), MINT]]);

  // ============================================================== THE HABIT  trick1-trick4  (pic11: the engineer at ease)
  const p11a = scene(S('trick1') - 0.5, pic('11', { ...Z(1, 0.5, 0.5, 1.05, 0.38, 0.4), dy: 0 }));
  drift(p11a, S('trick1'), E('trick4') - S('trick1'), Z(1.25, 0.4, 0.38, 1.15, 0.38, 0.36));
  shot(S('trick1') - 0.1, [cap('So what went wrong?', GOLD, { size: CAP * 1.1 })]);
  caps('trick2', [[null, 'A chat box feels private'], ['It feels like', 'Like asking a helper in the room']]);
  caps('trick3', [[null, 'But your words leave your computer', RED], ['They go to', P('They go to a company outside your own', 'To a company outside yours'), RED]]);
  caps('trick4', [[null, P('The reports describe no attacker', 'Reports: no attacker')], ['Only an ordinary habit', P('Only a habit: paste, and press Enter', 'A habit: paste, press Enter'), GOLD]]);

  // ============================================================== ONE QUESTION  back1-back6 (imagined)  (pic05, pic04, pic12 the colleague)
  const p05c = scene(S('back1') - 0.4, pic('05', Z(1.3, 0.48, 0.62, 1.3, 0.5, 0.5)));
  drift(p05c, S('back1'), dur('back1') + 0.4, Z(1, 0.5, 0.5, 1.15, 0.45, 0.45));
  shot(S('back1') - 0.1, [cap('Imagine: back to a day in March', GOLD)]);
  const p04f = scene(S('back2') - 0.4, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04f, S('back2'), dur('back2') + 0.4, Z(1.04, 0.5, 0.5, 1.2, 0.3, 0.38));
  shot(S('back2') - 0.1, [chat({ code: 1, bugTag: 'error' }, 'SCR', { bug: 1 }), cap(P('Same engineer. Same broken code.', 'Same man. Same code.'))]);
  const p12a = scene(S('back3') - 0.4, pic('12', { ...Z(1, 0.5, 0.5, 1.1, 0.33, 0.4), dy: 0 }));
  drift(p12a, S('back3'), E('back4') - S('back3'), Z(1.08, 0.48, 0.45, 1.2, 0.33, 0.36));
  caps('back3', [[null, P('This time, before pasting, he stops', 'This time, he stops'), MINT], ['and asks a colleague', 'He asks a colleague', MINT]]);
  shot(S('back4') - 0.1, [cap(P('“Can I paste this code into the chatbot?”', '“Can I paste this code in?”'), TXT, { size: CAP * 1.05 })]);
  if (K.portrait) move(p12a, S('back5') - 0.4, 1.4, { fx: 0.62 });
  drift(p12a, S('back5'), E('back5') - S('back5') + 0.4, Z(1.16, 0.52, 0.42, 1.25, 0.62, 0.34));
  caps('back5', [[null, '“Not the public one.”', MINT, { size: CAP * 1.05 }], ['Let us ask security', P('“Let us ask security which tool the company allows.”', '“Let us ask security.”'), MINT]]);
  const p04g = scene(S('back6') - 0.4, pic('04', Z(1.04, 0.5, 0.5, 1.2, 0.3, 0.38)));
  drift(p04g, S('back6'), dur('back6') + 1.5, Z(1, 0.5, 0.5, 1.15, 0.3, 0.4));
  const empty = chat({ title: 'ChatGPT', big: 'Nothing pasted', bigCol: MINT }, 'SCR');
  shot(S('back6') - 0.1, [empty, cap('One question first', MINT)]);
  swap(W_('back6', 'And the secret') - 0.1, cur[1], cap(P('The secret stays inside the company', 'The secret stays inside'), MINT));

  // ============================================================== THE IDEA BEHIND IT  idea1-idea14  (pic14 the worker and her folder, pic04, pic08, pic12)
  const p14b = scene(S('idea1') - 0.6, pic('14', Z(1, 0.5, 0.5, 1.15, 0.42, 0.4)));
  drift(p14b, S('idea1') - 0.6, E('idea3') - S('idea1') + 0.6, Z(1.15, 0.45, 0.45, 1.25, 0.42, 0.36));
  shot(S('idea1') - 0.1, [cap('The idea behind this story', GOLD)]);
  caps('idea2', [[null, P('A data leak into a public chatbot', 'A leak into a public chatbot')], ['In this course', 'The chat box leak', GOLD, { pre: 'In this course, we call it', size: CAP * 1.15 }]]);
  caps('idea3', [[null, 'Nobody has to attack you'], ['The text leaves', P('The text leaves because you send it', 'It leaves because you send it'), RED]]);
  move(p14b, S('idea4') - 0.3, 1.2, Z(1.08, 0.48, 0.5, 1.2, 0.45, 0.4));
  shot(S('idea4') - 0.1, [cap('What do people send?', GOLD)]);
  let prevK = null;
  for (const [w, s] of [['Code', 'Code'], ['meeting notes', 'Meeting notes'], ['company information', 'Company information'], ['personal details', 'Personal details']]) {
    const it = amt({ a: s, size: MAC * P(0.85, 0.7), c: TXT }, 'R'), t = W_('idea4', w) - 0.15;
    if (prevK) swap(t, prevK, it); else add(t, it);
    prevK = it;
  }
  const p01d = scene(S('idea5') - 0.4, pic('01', Z(1, 0.5, 0.5, 1.15, 0.42, 0.4)));
  drift(p01d, S('idea5'), dur('idea5') + 0.6, Z(1.1, 0.48, 0.45, 1.22, 0.42, 0.36));
  shot(S('idea5') - 0.1, [amt({ l1: 'Samsung staff survey, April 2023', a: '65%', size: MAC * 1.3, l2: 'said these services are a security risk' }, 'R')]);
  if (!K.portrait) add(W_('idea5', 'Bloomberg reported') - 0.1, cap('Bloomberg reported this number', GOLD));
  else swap(W_('idea5', 'Bloomberg reported') - 0.1, cur[0], amt({ l1: 'Reported by', a: 'Bloomberg', size: MAC * 0.8, c: TXT, l2: 'May 2023' }, 'R'));
  const p04h = scene(S('idea6') - 0.4, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  drift(p04h, S('idea6'), dur('idea6') + 0.4, Z(1.04, 0.5, 0.5, 1.2, 0.3, 0.38));
  const seen = chat({ title: 'Public chatbot', prompt: 'Work text…', big: 'The company running it can see this', bigCol: GOLD, bigSize: OT * P(1.15, 0.9) }, 'SCR', { ty: 0, a: 0 });
  shot(S('idea6') - 0.1, [seen, cap(P('UK National Cyber Security Centre', 'UK National Cyber Security Centre'), TXT, { size: CAP * 0.9 })]);
  typeIn(seen, S('idea6') + 0.3, 1.3); answer(seen, S('idea6') + 2.2, 0.4);
  const p14c = scene(S('idea7') - 0.4, pic('14', Z(1.12, 0.45, 0.5, 1.2, 0.45, 0.4)));
  drift(p14c, S('idea7'), E('idea8') - S('idea7'), Z(1.2, 0.47, 0.55, 1.28, 0.47, 0.42));
  shot(S('idea7') - 0.1, [cap('It works in four steps', GOLD, { size: CAP * 1.1 })]);
  shot(S('idea8') - 0.1, [cap('One: work text, and little time')]);
  const p04i = scene(S('idea9') - 0.4, pic('04', Z(1, 0.5, 0.5, 1.15, 0.3, 0.4)));
  const pst2 = chat({ title: 'Public chatbot', code: 1, bugAt: -1, prompt: 'Fix this.' }, 'SCR', { pst: 0 });
  shot(S('idea9') - 0.1, [pst2, cap(P('Two: you paste it into a public chatbot', 'Two: you paste it in'))]); to(pst2, S('idea9') + 0.3, 0.5, { pst: 1 });
  const p08c = scene(S('idea10') - 0.4, pic('08', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5, dy: 0 })));
  drift(p08c, S('idea10'), E('idea11') - S('idea10'), P({ zm: 1.35, fx: 0.5, fy: 0.52 }, { zm: 1.3, fx: 0.5, fy: 0.5, dy: 0 }));
  const pg2 = chip(P(1.6, 2));
  set(pg2, S('idea10') - 0.1, { u: gu, v: gv, s: 1 }); fadeIn(pg2, S('idea10') + 0.1, 0.4);
  shot(S('idea10') - 0.1, [cap(P('Three: it is stored on another company’s computers', 'Three: stored on their computers'))]); cur = [...cur, pg2];
  swap(S('idea11') - 0.1, cur[0], cap(P('Four: you cannot easily get it back', 'Four: hard to get back'), RED));
  fadeOut(pg2, E('idea11') + 0.2, 0.4); cur = cur.filter(x => x !== pg2);
  const p14d = scene(S('idea12') - 0.6, pic('14', Z(1.1, 0.45, 0.5, 1.2, 0.47, 0.42)));
  drift(p14d, S('idea12'), dur('idea12') + 0.6, Z(1.2, 0.47, 0.55, 1.3, 0.5, 0.45));
  shot(S('idea12') - 0.1, [cap(P('Warning sign: text you would not want made public', 'Would you want it public?'), RED, { pre: 'Warning sign' })]);
  const p12b = scene(S('idea13') - 0.4, pic('12', { ...Z(1, 0.5, 0.5, 1.1, 0.33, 0.4), dy: 0 }));
  drift(p12b, S('idea13'), E('idea14') - S('idea13'), Z(1.1, 0.5, 0.45, 1.2, 0.62, 0.36));
  caps('idea13', [[null, P('Do not put sensitive information into public chatbots', 'No sensitive text in public chatbots'), MINT, { pre: 'The defence' }], ['That is the centre', P('Advice of the UK National Cyber Security Centre', 'UK National Cyber Security Centre'), GOLD]]);
  caps('idea14', [[null, P('Ask which tool your company allows', 'Ask which tool is allowed'), MINT], ['Some companies', P('Some offer a private one, checked for safety', 'Some offer a safe private one'), MINT]]);

  // ============================================================== REMEMBER  close1-close4  (pic17: the three colleagues talk, the camera pulls back)
  const p17a = scene(S('close1') - 0.5, pic('17', Z(1.08, 0.5, 0.45, 1.15, 0.33, 0.4)));
  drift(p17a, S('close1'), K.lesson.T - S('close1'), Z(1, 0.5, 0.5, 1.15, 0.78, 0.4));
  shot(S('close1') - 0.1, [cap('So remember this story', GOLD)]);
  shot(S('close2') - 0.1, [cap(P('Before you paste work: would you be happy if this became public?', 'Before you paste: happy if this became public?'), GOLD)]);
  caps('close3', [[null, 'If not, ask which tool is allowed', MINT], ['If you already pasted', P('Already pasted something? Tell them at once.', 'Already pasted? Tell them now.'), RED]]);
  shot(S('close4') - 0.1, [cap('Stop. Check another way. Tell someone.', GOLD, { size: CAP * P(1.1, 1) })]);
  void fadeOut; void move; void p04i;
}
