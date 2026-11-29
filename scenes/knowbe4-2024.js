// knowbe4-2024 "The New Colleague". Form: minute by minute, after a long-fuse opening (the hiring). No map.
// Facts: lessons/knowbe4-2024/facts.md (KnowBe4 blog, 23 July 2024 + FAQ + October 2024 hiring changes).
// Rule 14 look: every moment stands on an illustrated scene (web/art/knowbe4-2024/sc01-sc04.png, reused with different crops),
// with ONE big readable object or caption on top at a time (text at least 4% of the frame height, captions at least 6%).
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, U, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip, art } = K;
  const X = kit(K), { W, go, check } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  const F = (id, f) => S(id) + dur(id) * f;
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const hm = m => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
  const FONT = "Arial,'Segoe UI',sans-serif";

  // ------------------------------------------------------------ the pictures: full frame, Ken Burns through props zm (zoom), fx/fy (focus)
  const IA = 1671 / 941;
  let zb = 20;
  function pic(n, init) {
    const PW = VW * U, PH = VH * U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:#0B1629"><img src="${art}knowbe4-2024/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++zb, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(PW, PH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(PW - iw, PW / 2 - st.fx * iw)), y = Math.min(0, Math.max(PH - ih, PH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  const move = (it, tt, d, p) => to(it, tt, d, p, 'smooth');
  const drift = (it, tt, d, p) => to(it, tt, d, p, 'linear');
  const push = (c, k = 1.07) => ({ ...c, zm: c.zm * k });
  // crops (laptop, phone): the phone crop sits on the people, never letterboxed
  const CR = {
    office: P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.46, fy: 0.5 }),
    hrWoman: P({ zm: 1.8, fx: 0.25, fy: 0.45 }, { zm: 1.15, fx: 0.3, fy: 0.45 }),
    onScreen: P({ zm: 2.3, fx: 0.62, fy: 0.58 }, { zm: 1.5, fx: 0.62, fy: 0.55 }),
    cv: P({ zm: 2.6, fx: 0.83, fy: 0.82 }, { zm: 1.8, fx: 0.83, fy: 0.8 }),
    secWide: P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.5 }),
    alert: P({ zm: 2.2, fx: 0.7, fy: 0.6 }, { zm: 1.4, fx: 0.7, fy: 0.6 }),
    secMan: P({ zm: 1.6, fx: 0.42, fy: 0.5 }, { zm: 1.1, fx: 0.44, fy: 0.5 }),
    farm: P({ zm: 1.04, fx: 0.45, fy: 0.5 }, { zm: 1, fx: 0.38, fy: 0.5 }),
    shelf: P({ zm: 1.8, fx: 0.85, fy: 0.45 }, { zm: 1.2, fx: 0.85, fy: 0.45 }),
    phoneWide: P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.4, fy: 0.5 }),
    phoneWoman: P({ zm: 1.5, fx: 0.35, fy: 0.45 }, { zm: 1.1, fx: 0.35, fy: 0.45 }),
    parcel: P({ zm: 2.2, fx: 0.84, fy: 0.75 }, { zm: 2.0, fx: 0.85, fy: 0.85 }),
  };
  // the background track: a new picture fades in (or cuts in under a dip), the old one goes once covered
  let curBg = null;
  function bg(n, tt, crop, d, fade = 0.5) {
    const p = pic(n, crop);
    if (fade) fadeIn(p, tt, fade); else set(p, tt, { o: 1 });
    if (curBg) fadeOut(curBg, tt + fade + 0.02, 0.05);
    curBg = p;
    if (d) drift(p, tt, d, push(crop));
    return p;
  }
  // the object track: one big object or caption at a time
  let cur = null;
  function show(tt, it) { if (cur && cur !== it) fadeOut(cur, tt, 0.25); if (it) fadeIn(it, tt + 0.2, 0.35, { scale: 0.97 }); cur = it; return it; }
  const clear = tt => { if (cur) set(cur, tt, { o: 0 }); cur = null; };

  // a caption on a dark band at the bottom: at least 6% of the frame height
  const CAP = P(52, 88);
  const band = (inner, maxW = P(0.9, 0.96) * VW * U) => `<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.84);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">${inner}</div>`;
  const capHtml = (s, c, pre, size = CAP) => `${pre ? `<div style="font:700 ${Math.round(CAP * 0.66)}px ${FONT};color:${COL.gold};margin-bottom:${CAP * 0.12}px">${pre}</div>` : ''}<div style="font:800 ${size}px/1.15 ${FONT};color:${c}">${s}</div>`;
  const cap = (s, c = COL.ink, pre = '') => el(band(capHtml(s, c, pre)), { u: 0, v: -VH / 2 + P(0.22, 0.4), anchor: 'b', z: 150 });
  // the same band, in the middle of the frame (titles)
  const mid = (s, c = COL.ink, pre = '', size = P(72, 96)) => el(band(capHtml(s, c, pre, size)), { u: 0, v: P(2.6, 4.6), z: 150 });

  // over a picture: one big readable card, text at least 4% of the frame height. It shows the latest step only (prop n), never a stack
  const FS = P(32, 57);
  function stepCard(title, items, o) {
    const it = el(`<div class="sc-h" style="font:700 ${FS}px/1.25 var(--ui);color:#6b7785"></div><div class="sc-l" style="font:700 ${FS}px/1.25 var(--ui);color:#1f2a37;margin-top:${FS * 0.25}px"></div>`,
      { cls: 'bank', z: 120, style: `padding:${FS * 0.4}px ${FS * 0.6}px;white-space:normal`, props: { n: 0 }, ...o });
    const h = it.node.querySelector('.sc-h'), l = it.node.querySelector('.sc-l'); let last = -1;
    it.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      h.textContent = n ? `${title} · ${n} of ${items.length}` : title;
      l.style.display = n ? 'flex' : 'none';
      if (n) { const [ic, s] = items[n - 1]; l.innerHTML = `<span style="display:flex;align-items:flex-start;gap:${FS * 0.35}px">${check('#15803d', FS)}<span>${ic} ${s}</span></span>`; } };
    return it;
  }
  const CARD_XY = { u: P(3.75, 0), v: P(2.7, 5.3), w: P(6.4, 7.4) };     // top right on the wall (laptop), top (phone)

  // a digital clock on a dark chip; prop m = minutes after midnight
  const clock = (u, v, size) => el(`<div class="col center" style="align-items:center;gap:4px"><span class="hd" style="font-size:${FS}px;color:${COL.muted};white-space:normal;text-align:center;max-width:${P(900, 740)}px">15 July 2024 · evening</span><span class="num ck" style="font-size:${size}px">21:55</span></div>`,
    { u, v, z: 130, cls: 'chip', props: { m: 21 * 60 + 55, alarm: 0 }, fn: (tt, st, n) => { const c = n.querySelector('.ck'); c.textContent = hm(st.m); c.style.color = st.alarm > 0.5 && Math.floor(tt * 3) % 2 ? COL.red : COL.ink; } });

  // =====================================================================  1. NINE FIFTY-FIVE (the alert on the security screen)
  bg('02', 0, CR.alert, S('open4') - 0.3, 0);
  const ck1 = clock(0, P(1.0, 2.0), P(130, 120));
  W(S('open1') - 0.2); fadeIn(ck1, go(0.6), 0.6, { scale: 0.85 });
  W(S('open2') + 0.2); t = go(0.4); show(t - 0.2, cap('Alarm: strange activity · a new employee', COL.red)); set(ck1, t, { alarm: 1 });
  W(S('open3') + 0.2); t = go(1.4); to(ck1, t, 1.4, { m: 22 * 60 + 20, alarm: 0 }, 'linear');
  show(t - 0.2, cap('25 minutes later: his laptop is cut off'));
  W(S('open4') - 0.3); t = go(0.4); fadeOut(ck1, t, 0.4);
  bg('01', t, CR.office, E('open4') + 0.6 - t);
  show(t + 0.2, mid('The New Colleague', COL.ink, 'A true story'));

  // =====================================================================  2. THE HIRING (a checklist that turns green)
  W(S('fuse1') - 0.6); t = go(0.6);
  const sc1 = bg('01', t, CR.hrWoman, S('fuse3') - 0.3 - t);
  const job = el(`<div class="col" style="gap:${FS * 0.2}px;white-space:normal"><span style="font:700 ${FS}px var(--ui);color:#6b7785">KnowBe4 · Job opening</span>` +
    `<b style="font:800 ${FS * 1.3}px/1.15 var(--ui);color:#1f2a37">Software engineer</b><span style="font:${FS}px/1.25 var(--ui);color:#45505e">a person who builds computer programs</span></div>`,
    { ...CARD_XY, cls: 'bank', z: 120, style: `padding:${FS * 0.4}px ${FS * 0.6}px` });
  show(S('fuse1') + 0.4, job);
  const ITEMS = [['📢', 'Job posted'], ['📄', 'Applications arrived'], ['🎥', '4 video interviews'], ['🖼️', 'Face matches the photo'],
    ['🔎', 'Background check: clear'], ['✉️', 'References: by email'], ['💻', 'Hired · laptop sent']];
  const step1 = stepCard('Hiring checklist', ITEMS, CARD_XY);
  show(S('fuse2') - 0.1, step1);
  [['fuse2', 0.35, 1], ['fuse2', 0.75, 2], ['fuse3', 0.3, 3], ['fuse4', 0.55, 4], ['fuse5', 0.6, 5], ['fuse6', 0.6, 6], ['fuse7', 0.5, 7]]
    .forEach(([id, f, n]) => to(step1, F(id, f), 0.05, { n }));
  // the video interviews: the camera pulls back to the call, then onto the face on the screen and the photo on the CV
  move(sc1, S('fuse3') - 0.3, 1.5, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.46, fy: 0.5 }));
  drift(sc1, S('fuse3') + 1.3, E('fuse3') - S('fuse3') - 1.3, P({ zm: 1.06, fx: 0.5, fy: 0.55 }, { zm: 1, fx: 0.48, fy: 0.5 }));
  move(sc1, S('fuse4') - 0.1, 1.6, P({ zm: 1.14, fx: 0.62, fy: 0.62 }, { zm: 1.02, fx: 0.66, fy: 0.5 }));
  drift(sc1, S('fuse5'), S('act1') - S('fuse5') - 1, P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1.02, fx: 0.47, fy: 0.5 }));
  const box = el(`<div class="col center chip" style="align-items:center;gap:6px"><span style="font-size:${P(70, 100)}px">📦</span><span class="ui" style="font-size:${FS}px;white-space:normal;text-align:center;max-width:${P(520, 640)}px">to the address he gave</span></div>`, { u: P(-1.8, 0), v: P(-2.0, 1.2), z: 130 });
  W(F('fuse7', 0.55)); t = go(0.8); fadeIn(box, t + 0.3, 0.5, { shift: [0.6, 0] });
  to(box, t + 1.2, 1.2, { du: P(-3.5, 0), dv: P(0, 1.2), o: 0 }, 'in');

  // =====================================================================  3. YOUR TURN
  const shade = cover(1, 140);
  const qt = el('What would you do?', { u: 0, v: P(0.5, -0.2), cls: 'disp', z: 145, style: `font-size:${P(56, 72)}px;white-space:normal;text-align:center;width:${P(1100, 740)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.6), cls: 'chip f-red hd', z: 145, style: `font-size:${FS}px;border-radius:8px` });
  const green = el(`<span class="lbl ui" style="font-size:${FS}px;color:${COL.green}">${check(COL.green, FS)}Every check is green</span>`, { u: 0, v: P(2.6, 3.0), z: 145 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-0.65, -2.0), z: 145, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); clear(t); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 }); fadeIn(green, t + 0.6, 0.4);
  W(F('turn', 0.6)); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  4. THE EVENING, MINUTE BY MINUTE (security room, scene 2)
  W(S('act1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([shade, qt, qs, ring, green], t); clear(t);
  const sc2 = bg('02', t, CR.alert, 0, 0);
  drift(sc2, t, S('act3') - 0.4 - t, push(CR.alert, 1.08));
  const ck2 = clock(P(4.7, 0), P(2.75, 5.4), P(64, 64));
  set(ck2, t, { o: 1 });
  const LOG = [
    ['act2', 21 * 60 + 55, '⚠️', 'Strange activity on the new employee’s account', 'r'],
    ['act3', 21 * 60 + 58, '📞', 'Security team calls him: “Do you need help?”', 'b'],
    ['act4', 22 * 60 + 1, '💬', 'He: “I was following a guide to fix my internet speed.”', 'g'],
    ['act5', 22 * 60 + 3, '🤔', 'Sounds believable. The team does not accept it.', 'b'],
    ['act6', 22 * 60 + 6, '🗂️', 'Records changed · programs nobody approved', 'r'],
    ['act7', 22 * 60 + 9, '🦠', 'A tiny computer downloads malware (harmful software)', 'r'],
    ['act8', 22 * 60 + 13, '📵', 'Asked for a call: “Not available.” Then silence.', 'g'],
    ['act9', 22 * 60 + 20, '⛔', 'Laptop cut off. Malware blocked, it never ran.', 'k']];
  // the live log: only the latest entry, big (one object, no stack)
  const log = el(`<div class="lg" style="padding:${FS * 0.2}px ${FS * 0.45}px"></div>`,
    { u: 0, v: P(-3.8, -6.55), w: P(10.4, 7.6), anchor: 'b', cls: 'bank', z: 130, props: { n: 0 } });
  {
    const box2 = log.node.querySelector('.lg'); let last = -1;
    const col = { r: '#b91c1c', b: '#1d4ed8', g: '#6b7785', k: '#15803d' };
    log.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      box2.innerHTML = LOG.slice(Math.max(0, n - 1), n).map(([, m, ic, s, c]) => `<div style="display:flex;flex-wrap:${P('nowrap', 'wrap')};gap:${FS * 0.2}px ${FS * 0.4}px;align-items:flex-start;padding:${FS * 0.2}px 0;font:${FS}px/1.3 var(--ui)"><b style="font-family:var(--hud);color:${col[c]};min-width:${FS * 2.6}px">${hm(m)}</b><span>${ic}</span><span style="${P('', 'flex-basis:100%;')}color:${c === 'k' ? col.k : '#1f2a37'};${c === 'k' ? 'font-weight:700' : ''}">${s}</span></div>`).join(''); };
  }
  LOG.forEach(([id, m], i) => { to(log, S(id) + 0.2, 0.05, { n: i + 1 }); to(ck2, S(id) + 0.2, 0.6, { m }); });
  fadeIn(log, S('act2') + 0.1, 0.4, { shift: [0, 0.15] });
  set(ck2, S('act2'), { alarm: 1 }); set(ck2, S('act9'), { alarm: 0 });
  // act3: the camera pulls back to the people, the one on the phone and the colleague leaning in
  move(sc2, S('act3') - 0.4, 1.4, CR.secWide);
  drift(sc2, S('act3') + 1.0, S('act6') - S('act3') - 1.0, P({ zm: 1.1, fx: 0.45, fy: 0.45 }, { zm: 1.04, fx: 0.44, fy: 0.45 }));
  move(sc2, S('act6') - 0.2, 1.6, P({ zm: 1.16, fx: 0.62, fy: 0.5 }, { zm: 1.02, fx: 0.64, fy: 0.5 }));   // the alert on the screen
  move(sc2, S('act8') - 0.2, 1.6, P({ zm: 1.12, fx: 0.45, fy: 0.45 }, { zm: 1.04, fx: 0.47, fy: 0.45 })); // the call goes silent
  drift(sc2, S('act9'), E('act9') - S('act9'), P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }));

  // =====================================================================  5. THE TRUTH (who was he?)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([ck2, log], t);
  bg('01', t, CR.onScreen, E('rev1') + 0.5 - t, 0);
  show(S('rev1') + 0.6, cap('A skilled worker from North Korea', COL.ink, 'The company says'));
  // rev2: the identity card, one big object over the CV on the desk
  bg('01', S('rev2') - 0.4, P({ zm: 1.8, fx: 0.8, fy: 0.8 }, { zm: 1.5, fx: 0.8, fy: 0.75 }), dur('rev2') + 0.6);
  const PH_ = P(190, 300);
  const idc = el(`<div style="display:flex;flex-direction:${P('row', 'column')};gap:${FS * 0.6}px;align-items:center;white-space:normal;max-width:${P(860, 700)}px">` +
    `<div style="flex:none;position:relative;width:${PH_}px;height:${PH_}px;border-radius:${FS * 0.4}px;overflow:hidden;background:#dfe6ee"><img src="${art}cast/p3_a.png" style="width:100%;height:100%;object-fit:cover;object-position:top"></div>` +
    `<div class="col" style="gap:${FS * 0.2}px;color:#1f2a37;${P('', 'text-align:center')}"><span style="font:700 ${FS}px var(--ui);color:#6b7785">Identity used</span><b style="font:800 ${FS * 1.15}px/1.2 var(--ui)">A real person’s name and past</b><span style="font:800 ${FS * 1.15}px var(--ui);color:#b91c1c">stolen</span><span style="font:700 ${FS}px var(--ui);color:#b91c1c">photo changed by AI</span></div></div>`,
    { u: 0, v: P(2.4, 2.6), cls: 'bank', z: 120, style: `padding:${FS * 0.5}px ${FS * 0.7}px` });
  show(S('rev2') - 0.1, idc);
  bg('01', S('rev3') - 0.4, CR.office, dur('rev3') + 0.6);
  show(S('rev3') - 0.1, cap('The face matched the photo.', COL.ink, 'The video was not said to be faked'));
  bg('04', S('rev4') - 0.4, CR.phoneWoman, dur('rev4') + 0.6);
  show(S('rev4') - 0.1, cap('Clear, because the identity was real.', COL.green, 'The background check'));
  // rev5 (scene 3): the laptop farm, a man unpacking a laptop, shelves of laptops behind
  W(S('rev5') - 0.35); t = go(0.6);
  bg('03', t, CR.farm, 0);
  drift(curBg, t, E('rev5') + 0.4 - t, P({ zm: 1.14, fx: 0.58, fy: 0.45 }, { zm: 1, fx: 0.48, fy: 0.5 }));
  show(t + 0.3, cap('The laptop went to a “laptop farm”', COL.ink, 'The company says'));

  // =====================================================================  6. HOW IT ENDED (one moment at a time)
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t); clear(t);
  bg('02', t, CR.secWide, E('end2') + 0.5 - t, 0);
  show(S('end1') + 0.2, cap('Stopped in time. No data taken.', COL.green, '15 July 2024'));
  show(S('end2') - 0.1, cap('Shared with Mandiant and the FBI', COL.ink, 'The next days'));
  bg('02', S('end3') - 0.4, CR.secMan, E('end4') - S('end3') + 0.8);
  show(S('end3') - 0.1, cap('A fake worker from North Korea', COL.red, 'Confirmed'));
  show(S('end4') - 0.1, cap('The company warns the world', COL.ink, '23 July 2024'));
  bg('04', S('end5') - 0.4, CR.parcel, dur('end5') + 0.6);
  show(S('end5') - 0.1, cap('New laptops go to a nearby delivery shop', COL.ink, 'New rule'));
  bg('04', S('end6') - 0.4, CR.phoneWoman, dur('end6') + 0.6);
  show(S('end6') - 0.1, cap('There, show a photo ID card', COL.ink, 'New rule'));
  show(F('end6', 0.55), cap('Every reference gets a phone call', COL.ink, 'New rule'));

  // =====================================================================  7. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t); clear(t);
  bg('01', t, CR.office, E('trick2') + 0.4 - t, 0);
  show(S('trick1') - 0.1, cap('So what was the trick?', COL.gold));
  show(S('trick2') - 0.1, cap('He did not break in.'));
  show(F('trick2', 0.45), cap('He came in through the hiring door.', COL.red));
  bg('01', S('trick3') - 0.4, CR.cv, dur('trick3') + 0.6);
  show(S('trick3') - 0.1, cap('Each check looked at one small thing.'));
  show(F('trick3', 0.55), cap('And each one passed.', COL.green));

  // =====================================================================  8. BEFORE THE LAPTOP LEAVES (imagined, scene 4)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t); clear(t);
  const sc4 = bg('04', t, CR.phoneWoman, S('back2') - 0.4 - t, 0);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 130, style: `font-size:${FS}px` });
  set(imag, t, { o: 1 });
  show(S('back1') + 0.2, cap('Back to the hiring office'));
  const NEW = [['back2', '📞', 'Phone every reference: not email alone'], ['back3', '🌐', 'Look at public pages: empty ones are a warning'], ['back4', '🪪', 'Laptop only where a photo ID card is checked']];
  // the new steps: one big card, the step being taken now
  const step4 = stepCard('New step', NEW.map(([, ic, s]) => [ic, s]), { u: P(3.55, 0), v: P(2.75, 3.85), w: P(6.6, 7.4) });
  show(S('back2') - 0.2, step4);
  NEW.forEach(([id2], i) => to(step4, S(id2) + 0.3, 0.05, { n: i + 1 }));
  move(sc4, S('back2') - 0.4, 1.2, CR.phoneWide);
  drift(sc4, S('back2') + 0.8, S('back4') - S('back2') - 1.0, P({ zm: 1.08, fx: 0.42, fy: 0.45 }, { zm: 1.02, fx: 0.4, fy: 0.45 }));
  move(sc4, S('back4') - 0.2, 1.6, P({ zm: 1.12, fx: 0.72, fy: 0.62 }, { zm: 1.02, fx: 0.74, fy: 0.55 }));  // the parcel waits for the ID check
  drift(sc4, S('back5'), E('back5') + 0.4 - S('back5'), P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }));
  const doubt = cap('A doubt can appear <span style="color:' + COL.gold + '">before</span> the laptop leaves.');
  W(S('back5') + 0.2); t = go(0.5); fadeIn(doubt, t, 0.5, { scale: 0.97 });

  // =====================================================================  9. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t); clear(t);
  hideAt([imag, step4, doubt], t);
  bg('01', t, CR.office, E('idea2') + 0.4 - t, 0);
  show(S('idea1') - 0.1, cap('The idea behind this story', COL.gold));
  show(S('idea2') - 0.1, cap('The fake job applicant', COL.gold, 'This trick is called'));
  show(F('idea2', 0.55), cap('They do not break in. They apply.'));
  bg('01', S('idea3') - 0.4, CR.onScreen, dur('idea3') + 0.6);
  show(S('idea3') - 0.1, cap('A remote job, interviews only on video'));
  bg('01', S('idea4') - 0.4, CR.cv, dur('idea4') + 0.6);
  show(S('idea4') - 0.1, cap('A stolen identity', COL.red));
  show(F('idea4', 0.55), cap('A photo changed by AI', COL.red));
  bg('03', S('idea5') - 0.4, CR.farm, dur('idea5') + 0.6);
  show(S('idea5') - 0.1, cap('Once hired: a laptop, an account, trust'));
  bg('02', S('idea6') - 0.4, CR.secMan, E('idea7') - S('idea6') + 0.8);
  show(S('idea6') - 0.1, cap('North Korean workers apply with false identities', COL.ink, 'FBI warning · since 2022'));
  show(S('idea7') - 0.1, cap('Some steal company data, then ask for money', COL.red, 'FBI warning · January 2025'));
  bg('04', S('idea8') - 0.5, CR.phoneWide, dur('idea8') + 0.6);
  show(S('idea8') - 0.1, cap('Warning signs come in small pieces', COL.gold, 'For H R'));
  bg('04', S('idea9') - 0.4, CR.phoneWoman, dur('idea9') + 0.6);
  show(S('idea9') - 0.1, cap('References only by email', COL.red, 'Warning sign'));
  show(F('idea9', 0.33), cap('Phone numbers over the internet', COL.red, 'Warning sign'));
  show(F('idea9', 0.66), cap('Almost nothing about them online', COL.red, 'Warning sign'));
  bg('04', S('idea10') - 0.4, CR.parcel, dur('idea10') * 0.5 + 0.3);
  show(S('idea10') - 0.1, cap('Delivery address is not the home address', COL.red, 'Warning sign'));
  bg('01', F('idea10', 0.5) - 0.2, CR.onScreen, dur('idea10') * 0.5 + 0.6);
  show(F('idea10', 0.5), cap('Camera off, or a blurred background', COL.red, 'Warning sign'));
  bg('04', S('idea11') - 0.4, CR.phoneWoman, dur('idea11') + 0.6);
  show(S('idea11') - 0.1, cap('Phone every reference', COL.green, 'The defence'));
  show(F('idea11', 0.5), cap('Check the ID card against the face', COL.green, 'The defence'));
  bg('04', S('idea12') - 0.4, CR.parcel, dur('idea12') + 0.6);
  show(S('idea12') - 0.1, cap('Equipment only to a checked address, after every check', COL.green, 'The defence'));
  bg('02', S('idea13') - 0.4, CR.secWide, dur('idea13') + 0.6);
  show(S('idea13') - 0.1, cap('One small doubt? Tell security before day one.', COL.green, 'The defence'));

  // =====================================================================  10. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t); clear(t);
  bg('01', t, CR.office, K.lesson.T - t, 0);
  show(S('close1') - 0.1, cap('So remember this story'));
  show(S('close2') - 0.1, cap('When every check says yes, you can still be wrong.', COL.gold));
  const dc3 = dur('close3');
  [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].forEach(([s, c], j) => show(S('close3') + dc3 * j / 3 - 0.1, cap(s, c)));
  const endc = el(band(`<div style="font:700 ${Math.round(CAP * 0.66)}px ${FONT};color:${COL.gold}">A true story</div>` +
    `<div style="font:800 ${P(64, 88)}px/1.15 ${FONT};color:${COL.ink};margin:${FS * 0.2}px 0 ${FS * 0.4}px">The New Colleague</div>` +
    `<div style="font:400 ${FS}px/1.3 ${FONT};color:#d6dde8">Source: KnowBe4, July and October 2024. FBI warnings, 2022 and 2025.</div>` +
    `<div style="font:italic 400 ${FS}px/1.3 ${FONT};color:#d6dde8;margin-top:${FS * 0.3}px">The faces are illustrations, not the real people.</div>`),
    { u: 0, v: 0, z: 150 });
  show(E('close3') + 0.4, endc);
}
