// twilio-cloudflare-2022 "Same Trick, Two Endings". Form: two endings (split screen). No map.
// Facts: lessons/twilio-cloudflare-2022/facts.md (Cloudflare blog 9 Aug 2022; Twilio incident report Aug-Oct 2022).
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip } = K;
  const X = kit(K), { W, go, check, cross, svgPhone } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  // the two halves
  const HW = P(6.7, 7.5), L0 = P([-3.55, 0], [0, 3.45]), R0 = P([3.55, 0], [0, -3.45]);
  const half = (pos, name, color) => el(`<div style="width:${HW * 100}px;height:${P(7.2, 6.6) * 100}px;border-radius:22px;border:2px solid ${color};background:rgba(255,255,255,.03)"></div>`, { u: pos[0], v: pos[1], z: 10 });
  const head = (pos, s, color) => el(`<span class="hd" style="font-size:${P(20, 22)}px;color:${color}">${s}</span>`, { u: pos[0], v: pos[1] + P(3.15, 2.85), z: 31 });
  const card = (pos, dv, html, cls = 'chip', o = {}) => el(html, { u: pos[0], v: pos[1] + dv, z: 31, cls, ...o });

  // ---- illustrated scenes (rule 14): ChatGPT pictures web/art/twilio-cloudflare-2022/scNN.png, full frame,
  //      slow push-in or pan (props zm, fx, fy); the phone crops onto the people, never letterboxed.
  const IA = 1672 / 941, ART = K.art + 'twilio-cloudflare-2022/';
  let curPic = null;
  function pic(n, init) {
    const PW = VW * K.U, PH = VH * K.U;
    const it = el(`<div style="position:relative;width:${PW}px;height:${PH}px;overflow:hidden;background:#0B1629"><img src="${ART}sc0${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: 6, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(PW, PH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(PW - iw, PW / 2 - st.fx * iw)), y = Math.min(0, Math.max(PH - ih, PH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  const scene = (t0, it, d = 0.5) => { fadeIn(it, t0, d); if (curPic) fadeOut(curPic, t0 + d + 0.02, 0.05); curPic = it; return it; };
  const drift = (it, t0, d, p) => to(it, t0, d, p, 'linear');
  const move = (it, t0, d, p) => to(it, t0, d, p, 'smooth');
  // captions on a dark band at the bottom: 6%+ of the frame height
  const CAP = P(50, 86), TXT = '#F6F8FB', GOLD = '#F2C46B', RED = '#FF8A80', MINT = '#7EE0C9';
  const FONT = "font-family:Arial,'Segoe UI',sans-serif;";
  const tx = (s, px, c = TXT) => `<div style="${FONT}font-weight:800;font-size:${Math.round(px)}px;line-height:1.18;color:${c}">${s}</div>`;
  const say = (s, c = TXT, o = {}) => el(`<div style="box-sizing:border-box;width:max-content;max-width:${P(90, 96) / 100 * VW * K.U}px;text-align:center;white-space:normal;background:rgba(8,14,26,.82);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * P(0.5, 0.25)}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4)">` +
    `${o.pre ? `<div style="${FONT}font-weight:700;font-size:${Math.round(CAP * 0.72)}px;color:${GOLD};margin-bottom:${CAP * 0.12}px">${o.pre}</div>` : ''}${tx(s, CAP, c)}</div>`,
    { u: 0, v: -VH / 2 + P(0.28, 0.45), anchor: 'b', z: 60 });
  let curCap = [];
  function shot(t0, list) {
    for (const it of curCap) if (!list.includes(it)) fadeOut(it, t0, 0.2);
    for (const it of list) if (!curCap.includes(it)) fadeIn(it, t0 + 0.2, 0.3, { scale: 0.97 });
    curCap = list;
  }

  // =====================================================================  1. THE NUMBER  (over sc01, dimmed: the two offices)
  const p0 = pic(1, P({ zm: 1.12, fx: 0.5, fy: 0.45 }, { zm: 1, fx: 0.5, fy: 0.45 })); set(p0, 0, { o: 1 });
  to(p0, 0, S('place1'), P({ zm: 1.2, fx: 0.5, fy: 0.42 }, { zm: 1.08, fx: 0.5, fy: 0.42 }), 'linear');
  const dim0 = cover(1, 8); set(dim0, 0, { o: 0.74 });
  const num = el('', { u: 0, v: P(1.5, 2.6), cls: 'num', z: 30, style: `font-size:${P(190, 220)}px;color:${RED}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('open1')) / Math.max(0.5, dur('open1') - 0.2))); n.textContent = Math.round(209 * (1 - Math.pow(1 - a, 3))); } });
  set(num, S('open1') - 0.1, { o: 1 });
  const cap = el(`<div style="${FONT}font-weight:800;font-size:${P(44, 64)}px;line-height:1.2;color:${TXT};white-space:normal;width:${P(1100, 720)}px;text-align:center">customer accounts reached by outsiders, at one company, in 2022</div>`, { u: 0, v: P(-0.6, -0.4), z: 30 });
  W(S('open2') + 0.3); fadeIn(cap, go(0.6), 0.6, { shift: [0, 0.12] });
  const other = say('Another company, the same text: no sign anyone got in.', MINT);
  W(S('open3') + 0.5); t = go(0.6); fadeOut(cap, t - 0.2, 0.3); fadeIn(other, t, 0.6, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:${P(18, 26)}px;white-space:normal;width:${P(1200, 740)}px;text-align:center"><span style="${FONT}font-weight:800;font-size:${P(36, 56)}px;color:${GOLD}">A true story</span>` +
    `<div class="disp" style="font-size:${P(96, 110)}px;line-height:1.1">Same Trick, Two Endings</div><div style="width:${P(300, 360)}px;height:5px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.2); t = go(0.4); [num, cap, other].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. TWO COMPANIES (split screen)
  const hl = half(L0, 'Twilio', COL.ice), hr = half(R0, 'Cloudflare', COL.gold);
  const nl = head(L0, 'Twilio', COL.ice), nr = head(R0, 'Cloudflare', COL.gold);
  const date = el(`<span class="hd" style="font-size:${P(16, 15)}px;color:${COL.muted}">Summer 2022</span>`, { u: 0, v: VH / 2 - P(0.3, 0.3), z: 31 });
  W(S('place1') - 0.6); t = go(0.6); fadeOut(tc, t, 0.4);
  // a staff sign-in page; f = text size in px (the big ones keep text at 4%+ of the frame height)
  const signIn = (f = 18, w = P(420, 460), head = 'Staff sign-in') => `<div class="col" style="gap:${f * 0.32}px;width:${w}px;color:#1f2a37"><span class="hd" style="font-size:${Math.max(12, f * 0.75)}px;color:#4b5765">${head}</span><div style="border:2px solid #cfd6df;border-radius:8px;padding:${f * 0.26}px ${f * 0.6}px;font:${f}px var(--ui)">name@company</div><div style="border:2px solid #cfd6df;border-radius:8px;padding:${f * 0.26}px ${f * 0.6}px;font:${f}px var(--ui)">●●●●●●●●</div><div style="background:#2d6cdf;color:#fff;border-radius:8px;padding:${f * 0.26}px;text-align:center;font:700 ${f}px var(--ui)">Sign in</div></div>`;
  // sc01 from the start of the place: the two offices; each company's sign-in page sits over its own office
  const p1 = pic(1, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.24, fy: 0.5 }));
  scene(t, p1, 0.6); fadeOut(dim0, t, 0.6); fadeOut(p0, t + 0.65, 0.05);
  const SF = P(32, 60), SWd = P(420, 600);
  const sl = el(`<div style="padding:${SF * 0.5}px ${SF * 0.7}px">${signIn(SF, SWd, 'Twilio sign-in')}</div>`, { u: P(-3.55, 0), v: P(2.3, 4.05), cls: 'bank', z: 31 });
  const sr = el(`<div style="padding:${SF * 0.5}px ${SF * 0.7}px">${signIn(SF, SWd, 'Cloudflare sign-in')}</div>`, { u: P(3.55, 0), v: P(2.3, 4.05), cls: 'bank', z: 31 });
  W(S('place2') + 0.2); t = go(0.6); fadeIn(sl, t, 0.5, { shift: [0, 0.15] });
  if (K.portrait) {                     // phone: one office at a time, Twilio then Cloudflare
    const tm = S('place2') + dur('place2') * 0.5;
    fadeOut(sl, tm, 0.3); move(p1, tm, 1.0, { fx: 0.72 }); fadeIn(sr, tm + 0.6, 0.4, { shift: [0, 0.15] });
    move(p1, S('text1') - 0.4, 0.8, { fx: 0.24 });
  } else fadeIn(sr, t + 0.2, 0.5, { shift: [0, 0.15] });

  // =====================================================================  3. THE TEXT
  // ONE big text bubble on the picture, beside the person it reaches, then the count (prop n: 0..1)
  const SM = P(36, 60);
  const sms = (pos, n) => el(`<div class="col" style="gap:${SM * 0.35}px;align-items:center;width:${P(540, 680)}px"><div class="bb them" style="font-size:${SM}px;line-height:1.2;max-width:100%;padding:${SM * 0.45}px ${SM * 0.6}px;box-shadow:0 12px 36px rgba(0,0,0,.45)">💬 “Your password has expired…”</div>` +
    `<div class="cnt" style="font-family:var(--ui);font-weight:800;font-size:${SM}px;color:${GOLD};background:rgba(8,14,26,.84);border-radius:${SM * 0.3}px;padding:${SM * 0.15}px ${SM * 0.45}px">${n}</div></div>`,
    { u: pos[0], v: pos[1], z: 32, props: { n: 0 }, fn: (tt, st, node) => { node.querySelector('.cnt').style.opacity = st.n; } });
  // sc01 continues: both phones buzz; push in on Twilio (left), later pan to Cloudflare (right)
  [hl, hr, nl, nr, date].forEach(x => set(x, 0, { o: 0 }));
  fadeOut(sl, S('text1') - 0.4, 0.3); fadeOut(sr, S('text1') - 0.4, 0.3);
  drift(p1, S('text1'), 1.4, P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1.04, fx: 0.24, fy: 0.48 }));
  move(p1, S('text1') + 1.4, 1.6, P({ zm: 1.5, fx: 0.25, fy: 0.5 }, { zm: 1.08, fx: 0.24, fy: 0.48 }));
  drift(p1, S('text1') + 3.0, S('text5') - S('text1') - 3.4, P({ zm: 1.58, fx: 0.25, fy: 0.5 }, { zm: 1.14, fx: 0.24, fy: 0.48 }));
  const smL = sms(P([4.05, 0.9], [0, 4.6]), '+ hundreds more');
  W(S('text1') + 0.2); t = go(0.5);
  shot(S('text1') - 0.1, [say('At Twilio', GOLD)]);
  fadeIn(smL, S('text1') + 2.6, 0.4, { scale: 0.9 }); to(smL, S('text1') + 3.6, 0.5, { n: 1 });
  shot(S('text2'), []); fadeOut(smL, S('text2') + 0.1, 0.4);
  const msg = el(`<div class="col" style="gap:${P(16, 24)}px;width:${P(1000, 720)}px"><span class="hd" style="font-size:${P(32, 52)}px;line-height:1.2;color:#dfe6f0;white-space:normal">💬 From: “IT team”</span>` +
    `<div class="bb them tx" style="font-size:${P(50, 66)}px;line-height:1.25;max-width:100%;padding:${P(24, 30)}px ${P(30, 34)}px"></div></div>`,
    { u: 0, v: P(0.2, 0.6), z: 40, cls: 'chip', props: { y: 1, link: 0 }, fn: (tt, st, n) => {
      const s = 'Your password has expired. Please sign in here: ';
      const tx = n.querySelector('.tx');
      tx.textContent = K.reveal(s, st.y);
      if (st.link > 0.5) tx.insertAdjacentHTML('beforeend', '<u style="color:#1d4ed8">sign-in link</u>'); } });
  const veil = cover(1, 38);
  W(S('text2') + 0.1); t = go(0.5); to(veil, t, 0.5, { o: 0.7 }); fadeIn(msg, t, 0.5, { scale: 0.9 });
  W(S('text3')); t = go(Math.max(0.8, dur('text3') - 0.3));
  const FF = P(36, 58);
  const fake = el(`<div class="bk-bar" style="font-size:${P(26, 40)}px;padding:${P(10, 14)}px ${P(16, 20)}px"><span class="dots"><i></i><i></i><i></i></span>🔒 sign-in page</div><div style="padding:${FF * 0.6}px ${FF * 0.7}px;position:relative">${signIn(FF, P(620, 600))}<span class="stamp" style="position:absolute;right:${FF * 0.5}px;top:${FF * 0.5}px;transform:rotate(-8deg);font-size:${P(34, 52)}px">Fake</span></div>`,
    { u: 0, v: P(-0.2, 0), cls: 'bank', z: 41 });
  W(S('text4') + 0.1); t = go(0.6); to(msg, t, 0.3, { link: 1 }); fadeOut(msg, t + 0.6, 0.3); fadeIn(fake, t + 0.6, 0.5, { scale: 0.9 });
  const smR = sms(P([-4.05, 0.9], [0, 4.6]), 'to more than 100 people');
  W(S('text5') - 0.2); t = go(0.5); fadeOut(fake, t, 0.4); to(veil, t, 0.4, { o: 0 }); fadeOut(smL, t, 0.3);
  move(p1, t, 1.4, P({ zm: 1.5, fx: 0.75, fy: 0.5 }, { zm: 1.08, fx: 0.72, fy: 0.48 }));
  drift(p1, t + 1.4, S('tw1') - t - 1.9, P({ zm: 1.58, fx: 0.75, fy: 0.5 }, { zm: 1.14, fx: 0.72, fy: 0.48 }));
  shot(S('text5') - 0.1, [say('At Cloudflare', GOLD)]);
  fadeIn(smR, t + 1.2, 0.4, { scale: 0.9 }); to(smR, t + 2.2, 0.5, { n: 1 });

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.3, 0.4), cls: 'disp', z: 50, style: `font-size:${P(84, 100)}px;line-height:1.1;white-space:normal;text-align:center;width:${P(1200, 720)}px` });
  const qs = el('Stop', { u: 0, v: P(2.1, 2.9), cls: 'chip f-red hd', z: 50, style: `font-size:${P(44, 64)}px;border-radius:12px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.6, -2.0), z: 50, s: P(1.6, 2), props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); shot(t - 0.2, []); fadeOut(smR, t, 0.4); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.7); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. ENDING ONE: TWILIO (left lights up)
  W(S('tw1') - 0.5); t = go(0.45); [shade, qt, qs, ring, smL, smR].forEach(x => fadeOut(x, t, 0.45));
  // sc02: an employee types his password into the sign-in page, his phone glowing on the desk
  const p2 = scene(t, pic(2, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 })), 0.45);
  drift(p2, t + 0.45, S('tw2') - t - 0.45, P({ zm: 1.1, fx: 0.46, fy: 0.45 }, { zm: 1.06, fx: 0.42, fy: 0.45 }));
  move(p2, S('tw2') - 0.2, 1.6, P({ zm: 1.14, fx: 0.55, fy: 0.45 }, { zm: 1.06, fx: 0.48, fy: 0.45 }));
  drift(p2, S('tw2') + 1.4, S('cf1') - S('tw2') - 1.8, P({ zm: 1.2, fx: 0.55, fy: 0.42 }, { zm: 1.12, fx: 0.48, fy: 0.42 }));
  shot(S('tw1') - 0.2, [say('Here is the first ending: Twilio', GOLD)]);
  shot(S('tw1') + dur('tw1') * 0.42, [say('⌨️ Some typed their passwords', RED)]);
  shot(S('tw2') - 0.1, [say('They get in, then reach customer data', RED)]);
  shot(S('tw3') - 0.1, [say('4 August: Twilio finds out', GOLD)]);
  // the count, big, on the wall of the picture
  const cnt = el('', { u: P(4.3, 0), v: P(2.35, 4.6), z: 40, style: `background:rgba(8,14,26,.84);border-radius:24px;padding:${P(10, 14)}px ${P(34, 44)}px;box-shadow:0 14px 40px rgba(0,0,0,.45);font-family:var(--hud);font-weight:700;font-size:${P(120, 170)}px;line-height:1.1;color:${RED}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('tw4') - 0.3) / 2.5)); const s = String(Math.round(125 + 84 * a)); if (n.textContent !== s) n.textContent = s; } });
  fadeIn(cnt, S('tw4') + 0.1, 0.4, { scale: 0.85 });
  shot(S('tw4') - 0.1, [say('customer accounts reached')]);

  // =====================================================================  6. ENDING TWO: CLOUDFLARE (right lights up, minute by minute)
  // back to the Cloudflare office of sc01 (her phone buzzes), then sc03
  t = S('cf1') - 0.4; fadeOut(cnt, t, 0.4);
  const p1b = scene(t, pic(1, P({ zm: 1.5, fx: 0.75, fy: 0.5 }, { zm: 1.08, fx: 0.72, fy: 0.48 })));
  drift(p1b, t + 0.5, S('cf3') - t - 0.5, P({ zm: 1.62, fx: 0.75, fy: 0.48 }, { zm: 1.16, fx: 0.72, fy: 0.46 }));
  shot(t, [say('Now the second ending: Cloudflare', GOLD)]);
  shot(S('cf2') - 0.1, [say(`<span style="color:${GOLD}">0 min</span> · 20 July: the texts arrive`)]);
  // sc03: the open office, everyone on their phones, reporting at once
  const p3 = scene(S('cf3') - 0.4, pic(3, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.66, fy: 0.5 })));
  drift(p3, S('cf3'), dur('cf3'), P({ zm: 1.08, fx: 0.55, fy: 0.45 }, { zm: 1.04, fx: 0.66, fy: 0.45 }));
  move(p3, S('cf4') - 0.2, 1.8, P({ zm: 1.12, fx: 0.4, fy: 0.45 }, { zm: 1.04, fx: 0.22, fy: 0.45 }));
  drift(p3, S('cf4') + 1.6, S('cf6') - S('cf4') - 1.9, P({ zm: 1.16, fx: 0.4, fy: 0.45 }, { zm: 1.08, fx: 0.22, fy: 0.45 }));
  move(p3, S('cf6') - 0.3, 1.6, P({ zm: 1.2, fx: 0.62, fy: 0.42 }, { zm: 1.08, fx: 0.66, fy: 0.6 }));
  drift(p3, S('cf6') + 1.3, S('tr1') - S('cf6') - 1.8, P({ zm: 1.28, fx: 0.64, fy: 0.4 }, { zm: 1.16, fx: 0.66, fy: 0.62 }));
  const mins = (m, s, c) => say(`<span style="color:${GOLD}">${m}</span> · ${s}`, c);
  shot(S('cf3') - 0.1, [mins('+1 min', 'Staff are already reporting it', MINT)]);
  shot(S('cf3') + dur('cf3') * 0.5, [say('76 people got the text in under a minute', TXT)]);
  shot(S('cf4') - 0.1, [mins('+3 min', 'The fake site is blocked at work', MINT)]);
  shot(S('cf5') - 0.1, [mins('+37 min', 'The fake site is taken down', MINT)]);
  shot(S('cf6') - 0.1, [say('⌨️ Three still typed their passwords', RED)]);
  shot(S('cf7') + 0.2, [say('🔑 Each has a security key: it only works with the real page', GOLD)]);
  shot(S('cf8') - 0.1, [say('No sign anyone got in. Nobody was blamed.', MINT)]);

  // ---- from here on: the same pictures again, with other crops; one big object or caption at a time
  const F = (id, f) => S(id) + dur(id) * f;
  const bg = (n, t0, a, b, d) => { const it = scene(t0, pic(n, a)); drift(it, t0 + 0.5, d, b); return it; };
  const dim = cover(1, 20);
  const dimTo = (t0, o) => to(dim, t0, 0.4, { o });
  const OT = P(40, 64);                                     // object text: 5%/4.5% of the frame height
  const obj = (html, u, v, o = {}) => el(html, { u, v, z: 42, ...o });
  const card2 = (inner, w) => `<div style="box-sizing:border-box;width:${w}px;text-align:center;white-space:normal;background:rgba(8,14,26,.86);border-radius:${OT * 0.4}px;padding:${OT * 0.45}px ${OT * 0.6}px;box-shadow:0 14px 40px rgba(0,0,0,.45)">${inner}</div>`;
  const bubble = (s, size = OT, extra = '') => `<div class="bb them" style="font-size:${size}px;line-height:1.25;max-width:100%;white-space:normal;padding:${size * 0.45}px ${size * 0.6}px;box-shadow:0 12px 36px rgba(0,0,0,.45);${extra}">${s}</div>`;

  // =====================================================================  7. THE TRICK  (sc01 again: both offices)
  const pT = bg(1, S('tr1') - 0.5, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1.1, fx: 0.24, fy: 0.45 }), P({ zm: 1.1, fx: 0.5, fy: 0.45 }, { zm: 1.1, fx: 0.24, fy: 0.45 }), S('tr3') - S('tr1'));
  shot(S('tr1') - 0.3, [say('So what was the trick?', GOLD)]);
  const sameMsg = obj(`<div style="width:${P(900, 720)}px">${bubble('💬 “Your password has expired. Sign in here.”', P(46, 62))}</div>`, 0, P(1.0, 2.4));
  dimTo(S('tr2') - 0.2, 0.55);
  shot(S('tr2') - 0.1, [sameMsg, say('It seems to come from your company, and links to a fake page')]);
  dimTo(S('tr3') - 0.2, 0);
  if (K.portrait) move(pT, S('tr3') - 0.2, 2.2, { fx: 0.72 });
  shot(S('tr3') - 0.1, [say('Both got the texts. What came next was different.', GOLD)]);
  bg(3, S('tr4') - 0.4, P({ zm: 1.3, fx: 0.25, fy: 0.42 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.4, fx: 0.28, fy: 0.42 }, { zm: 1.08, fx: 0.42, fy: 0.45 }), dur('tr4') + 0.4);
  shot(S('tr4') - 0.1, [say('Cloudflare: reported within a minute', MINT)]);
  shot(F('tr4', 0.5), [say('🔑 A password alone was not enough', GOLD)]);

  // =====================================================================  8. ONE REPORT (imagined)  (sc02 again: the desk and the phone)
  bg(2, S('back1') - 0.5, P({ zm: 1.6, fx: 0.7, fy: 0.62 }, { zm: 1.1, fx: 0.64, fy: 0.62 }), P({ zm: 1.7, fx: 0.7, fy: 0.64 }, { zm: 1.16, fx: 0.64, fy: 0.64 }), E('back2') - S('back1') + 0.4);
  shot(S('back1') - 0.2, [say('Back to the first text', GOLD, { pre: 'Imagine' })]);
  const OW = P(560, 680), OU = P(3.3, 0), OV = P(1.2, 4.0);
  const first = obj(`<div style="width:${OW}px">${bubble('💬 “Your password has expired. Please sign in here: <u>link</u>”', OT, 'opacity:.92')}</div>`, OU, OV, { props: { x: 0 },
    fn: (tt, st, n) => { n.firstChild.style.textDecoration = st.x > 0.5 ? 'line-through' : 'none'; n.style.filter = st.x > 0.5 ? 'grayscale(1)' : ''; } });
  const own = obj(`<div class="bk-bar" style="font-size:${P(26, 40)}px;padding:${P(10, 14)}px ${P(16, 20)}px"><span class="dots"><i></i><i></i><i></i></span>🔒 your usual bookmark</div><div style="padding:${OT * 0.5}px ${OT * 0.6}px">${signIn(P(32, 56), P(500, 600))}</div>`, OU, OV, { cls: 'bank' });
  shot(F('back1', 0.3), [first, say('Back to the first text', GOLD, { pre: 'Imagine' })]);
  to(first, S('back2') + 0.2, 0.3, { x: 1 });
  shot(S('back2') - 0.1, [first, say('You do not tap the link.', RED)]);
  shot(F('back2', 0.45), [own, say('You open the page yourself, as always.', MINT)]);
  // sc04: he walks over and shows the text to the security team, who listen and thank him
  const p4 = scene(S('back3') - 0.4, pic(4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.5 })));
  drift(p4, S('back3'), dur('back3'), P({ zm: 1.08, fx: 0.45, fy: 0.42 }, { zm: 1.04, fx: 0.3, fy: 0.45 }));
  move(p4, S('back4') - 0.3, 1.4, P({ zm: 1.12, fx: 0.55, fy: 0.42 }, { zm: 1.04, fx: 0.64, fy: 0.45 }));
  move(p4, S('back5') - 0.3, 1.6, P({ zm: 1.04, fx: 0.5, fy: 0.45 }, { zm: 1, fx: 0.36, fy: 0.45 }));
  drift(p4, S('back5') + 1.3, S('idea1') - S('back5') - 1.6, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.36, fy: 0.5 }));
  shot(S('back3') - 0.1, [say('“I got a text saying my password has expired. Is it real?”', TXT, { pre: 'You, to the IT team' })]);
  shot(S('back4') - 0.1, [say('“No. Thank you. We are warning everyone now.”', MINT, { pre: 'IT team' })]);
  shot(S('back5') - 0.1, [say('📣 One report: everyone is warned in minutes', MINT)]);

  // =====================================================================  9. THE IDEA BEHIND IT
  bg(1, S('idea1') - 0.5, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }), P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.06, fx: 0.5, fy: 0.45 }), E('idea2') - S('idea1') + 0.4);
  shot(S('idea1') - 0.2, [say('The idea behind this story', GOLD)]);
  const name = obj(card2(`<div class="disp" style="font-size:${P(110, 120)}px;line-height:1.05">Phishing</div><div style="${FONT}font-weight:800;font-size:${P(46, 62)}px;color:${GOLD};margin-top:${OT * 0.3}px">by text message: “smishing”</div>`, P(900, 720)), 0, P(0.9, 1.2));
  dimTo(S('idea2') - 0.2, 0.55);
  shot(S('idea2') - 0.1, [name]);
  dimTo(S('idea3') - 0.3, 0);
  // someone you trust: her phone, close
  bg(1, S('idea3') - 0.4, P({ zm: 1.7, fx: 0.72, fy: 0.45 }, { zm: 1.2, fx: 0.74, fy: 0.45 }), P({ zm: 1.8, fx: 0.72, fy: 0.45 }, { zm: 1.26, fx: 0.74, fy: 0.45 }), dur('idea3') + 0.4);
  const trust = obj(`<div style="width:${P(520, 680)}px">${bubble('💬 From: “IT team”', OT)}</div>`, P(-3.6, 0), P(1.3, 4.6));
  shot(S('idea3') - 0.1, [trust, say('It pretends to come from someone you trust')]);
  // the fake page: his monitor, close, with a FAKE stamp on it
  bg(2, S('idea4') - 0.4, P({ zm: 1.7, fx: 0.58, fy: 0.45 }, { zm: 1.15, fx: 0.58, fy: 0.45 }), P({ zm: 1.7, fx: 0.58, fy: 0.45 }, { zm: 1.15, fx: 0.58, fy: 0.45 }), 0.1);
  const stamp = obj(`<span class="stamp" style="font-size:${P(64, 84)}px;transform:rotate(-10deg);display:inline-block">Fake</span>`, P(0.15, 0.2), P(-0.45, -0.5));
  shot(S('idea4') - 0.1, [stamp, say('A fake sign-in page that looks exactly like the real one', RED)]);
  // what you type goes to the thief
  bg(2, S('idea5') - 0.4, P({ zm: 1.5, fx: 0.38, fy: 0.42 }, { zm: 1.1, fx: 0.4, fy: 0.45 }), P({ zm: 1.6, fx: 0.38, fy: 0.4 }, { zm: 1.16, fx: 0.4, fy: 0.42 }), dur('idea5') + 0.4);
  const thief = obj(card2(`<div style="${FONT}font-weight:800;font-size:${P(64, 80)}px;color:${TXT};letter-spacing:.06em;white-space:nowrap">${P('●●●●●●', '●●●●')} ➜ 🕵️</div>`, P(540, 640)), P(3.6, 0), P(2.3, 4.6));
  shot(S('idea5') - 0.1, [thief, say('Whatever you type goes straight to the thief', RED)]);
  // the FBI count
  bg(3, S('idea6') - 0.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }), P({ zm: 1.08, fx: 0.5, fy: 0.45 }, { zm: 1.06, fx: 0.5, fy: 0.45 }), dur('idea6') + 0.6);
  dimTo(S('idea6') - 0.3, 0.6);
  const fbi = obj(card2(`<div style="${FONT}font-weight:800;font-size:${P(42, 58)}px;color:${TXT}">No. 1 crime reported to the FBI, 2024</div><div class="num" style="font-size:${P(150, 170)}px;line-height:1.1;color:${GOLD}">193,000</div><div style="${FONT}font-weight:800;font-size:${P(42, 58)}px;color:${TXT}">phishing complaints</div>`, P(900, 720)), 0, P(0.6, 0.9));
  shot(S('idea6') - 0.1, [fbi]);
  // the three steps, one at a time
  dimTo(S('idea7') - 0.3, 0);
  bg(2, S('idea7') - 0.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.42, fy: 0.5 }), P({ zm: 1.08, fx: 0.48, fy: 0.45 }, { zm: 1.06, fx: 0.42, fy: 0.45 }), dur('idea7') + 0.4);
  shot(S('idea7') - 0.1, [say('The trick has three steps', GOLD)]);
  bg(1, S('idea8') - 0.4, P({ zm: 1.7, fx: 0.25, fy: 0.45 }, { zm: 1.2, fx: 0.24, fy: 0.45 }), P({ zm: 1.85, fx: 0.25, fy: 0.42 }, { zm: 1.3, fx: 0.24, fy: 0.42 }), E('idea9') - S('idea8') + 0.4);
  shot(S('idea8') - 0.1, [say('⚠️ Something is wrong with your account', TXT, { pre: 'Step 1' })]);
  shot(S('idea9') - 0.1, [say('⏱️ Hurry! Here is a link', TXT, { pre: 'Step 2' })]);
  bg(2, S('idea10') - 0.4, P({ zm: 1.6, fx: 0.6, fy: 0.42 }, { zm: 1.15, fx: 0.58, fy: 0.45 }), P({ zm: 1.7, fx: 0.6, fy: 0.42 }, { zm: 1.2, fx: 0.58, fy: 0.45 }), dur('idea10') + 0.4);
  shot(S('idea10') - 0.1, [say('🔑 A fake page asks for your password, sometimes a code', TXT, { pre: 'Step 3' })]);
  // the warning signs, one at a time
  bg(1, S('idea11') - 0.5, P({ zm: 1.7, fx: 0.72, fy: 0.45 }, { zm: 1.2, fx: 0.74, fy: 0.42 }), P({ zm: 1.85, fx: 0.72, fy: 0.42 }, { zm: 1.3, fx: 0.74, fy: 0.4 }), dur('idea11') + 0.4);
  shot(S('idea11') - 0.1, [say('🔗 A link about your password', RED, { pre: 'Warning sign' })]);
  shot(F('idea11', 0.45), [say('⏱️ A rush', RED, { pre: 'Warning sign' })]);
  shot(F('idea11', 0.62), [say('🔤 An address that is almost right', RED, { pre: 'Warning sign' })]);
  // the defence
  bg(2, S('idea12') - 0.4, P({ zm: 1.05, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }), P({ zm: 1.15, fx: 0.55, fy: 0.45 }, { zm: 1.08, fx: 0.55, fy: 0.45 }), dur('idea12') + 0.4);
  shot(S('idea12') - 0.1, [say('🌐 Never sign in from a link. Open the page yourself.', MINT, { pre: 'The defence' })]);
  bg(3, S('idea13') - 0.4, P({ zm: 1.3, fx: 0.66, fy: 0.42 }, { zm: 1.1, fx: 0.66, fy: 0.55 }), P({ zm: 1.4, fx: 0.66, fy: 0.4 }, { zm: 1.16, fx: 0.66, fy: 0.55 }), dur('idea13') + 0.4);
  shot(S('idea13') - 0.1, [say('🔑 A security key cannot be fooled by a fake page', MINT, { pre: 'The defence' })]);
  bg(4, S('idea14') - 0.4, P({ zm: 1.25, fx: 0.35, fy: 0.4 }, { zm: 1.06, fx: 0.3, fy: 0.45 }), P({ zm: 1.35, fx: 0.35, fy: 0.38 }, { zm: 1.12, fx: 0.3, fy: 0.42 }), dur('idea14') + 0.4);
  shot(S('idea14') - 0.1, [say('📣 Already typed it? Report at once.', MINT, { pre: 'The defence' })]);

  // =====================================================================  10. REMEMBER
  bg(4, S('close1') - 0.4, P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.46, fy: 0.5 }), P({ zm: 1.05, fx: 0.5, fy: 0.48 }, { zm: 1.04, fx: 0.46, fy: 0.48 }), dur('close1') + 0.6);
  shot(S('close1') - 0.1, [say('So remember this story', GOLD)]);
  bg(2, S('close2') - 0.4, P({ zm: 1.2, fx: 0.62, fy: 0.55 }, { zm: 1.06, fx: 0.6, fy: 0.5 }), P({ zm: 1.3, fx: 0.62, fy: 0.55 }, { zm: 1.12, fx: 0.6, fy: 0.5 }), dur('close2') + 0.4);
  shot(S('close2') - 0.1, [say('A text says to sign in? Never use its link.', GOLD)]);
  shot(F('close2', 0.5), [say('Open the page yourself, and report the message.', MINT)]);
  bg(4, S('close3') - 0.4, P({ zm: 1.2, fx: 0.62, fy: 0.42 }, { zm: 1.06, fx: 0.64, fy: 0.45 }), P({ zm: 1.3, fx: 0.62, fy: 0.4 }, { zm: 1.1, fx: 0.64, fy: 0.42 }), E('close4') - S('close3') + 4);
  shot(S('close3') - 0.1, [say('Already typed it? Tell someone at once.')]);
  shot(F('close3', 0.55), [say('At Cloudflare, nobody was blamed.', MINT)]);
  // the reflex: one big word at a time
  dimTo(S('close4') - 0.3, 0.7);
  const dc4 = dur('close4');
  const words = [['Stop.', RED], ['Check another way.', GOLD], ['Tell someone.', MINT]].map(([s, c]) =>
    obj(s, 0, 0.2, { cls: 'disp', style: `font-size:${P(110, 120)}px;line-height:1.1;color:${c};white-space:normal;text-align:center;width:${P(1200, 720)}px` }));
  words.forEach((w, j) => shot(S('close4') + dc4 * j / 3 - (j ? 0 : 0.2), [w]));
  const endc = obj(`<div class="col center" style="align-items:center;gap:${OT * 0.45}px;white-space:normal;width:${P(1240, 740)}px;text-align:center">` +
    `<span style="${FONT}font-weight:800;font-size:${P(34, 52)}px;color:${GOLD}">A true story</span><div class="disp" style="font-size:${P(76, 92)}px;line-height:1.1">Same Trick, Two Endings</div>` +
    `<div style="${FONT}font-weight:700;font-size:${P(34, 60)}px;line-height:1.25;color:#dfe6f0">Sources: Cloudflare blog, August 2022. Twilio incident report, 2022. FBI crime report, 2024.</div>` +
    `<div style="${FONT}font-weight:700;font-size:${P(34, 60)}px;line-height:1.25;color:${MINT}">The texts and pages are rebuilt. The report at the end is imagined.</div></div>`, 0, 0);
  shot(E('close4') + 0.3, [endc]);
}

