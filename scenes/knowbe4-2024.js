// knowbe4-2024 "The New Colleague". Form: minute by minute, after a long-fuse opening (the hiring). No map.
// Facts: lessons/knowbe4-2024/facts.md (KnowBe4 blog, 23 July 2024 + FAQ + October 2024 hiring changes).
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip, tile, talk, art } = K;
  const X = kit(K), { W, go, check, cross, svgPhone, svgMon, svgBld } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  const hm = m => `${Math.floor(m / 60)}:${String(Math.floor(m % 60)).padStart(2, '0')}`;

  // a digital clock; prop m = minutes after midnight
  const clock = (u, v, size) => el(`<div class="col center" style="align-items:center;gap:4px"><span class="hd" style="font-size:${P(14, 18)}px;color:${COL.muted}">15 July 2024 · evening</span><span class="num ck" style="font-size:${size}px">21:55</span></div>`,
    { u, v, z: 32, props: { m: 21 * 60 + 55, alarm: 0 }, fn: (tt, st, n) => { const c = n.querySelector('.ck'); c.textContent = hm(st.m); c.style.color = st.alarm > 0.5 && Math.floor(tt * 3) % 2 ? COL.red : COL.ink; } });

  // =====================================================================  1. NINE FIFTY-FIVE
  const ck1 = clock(0, P(1.2, 2.2), P(130, 110));
  W(S('open1') - 0.2); fadeIn(ck1, go(0.6), 0.6, { scale: 0.85 });
  const alarm = el(`<span class="lbl hd" style="font-size:${P(20, 22)}px">⚠️ Alarm: strange activity · new employee</span>`, { u: 0, v: P(-0.8, -0.6), cls: 'chip f-red', z: 32 });
  W(S('open2') + 0.2); t = go(0.4); fadeIn(alarm, t, 0.4, { scale: 1.4 }); set(ck1, t, { alarm: 1 });
  const cut = el(`<div class="lbl" style="gap:18px">${svgMon(70, COL.red)}<span class="disp" style="font-size:${P(32, 30)}px">Laptop cut off</span></div>`, { u: 0, v: P(-2.4, -2.4), z: 32 });
  W(S('open3') + 0.2); t = go(1.4); to(ck1, t, 1.4, { m: 22 * 60 + 20, alarm: 0 }, 'linear'); fadeIn(cut, t + 1.2, 0.4, { scale: 1.3 });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(54, 40)}px">The New Colleague</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); [ck1, alarm, cut].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.4), 1.0, { shift: [0, -0.1] });

  // =====================================================================  2. THE HIRING (a checklist that turns green)
  const off = X.office(1);
  const tag = el(`<div class="col"><span class="hd" style="font-size:12px;color:${COL.gold}">KnowBe4</span><span class="hd" style="font-size:17px">The hiring office</span></div>`,
    { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip', z: 16 });
  W(S('fuse1') - 0.6); t = go(0.6); fadeOut(tc, t, 0.4); fadeIn(off, t, 0.8, { scale: 1.06 }); fadeIn(tag, t + 0.4, 0.4);
  const job = el(`<div class="col" style="gap:8px;white-space:normal;width:${P(520, 640)}px"><span class="hd" style="font-size:13px;color:#6b7785">Job opening</span>` +
    `<b style="font:700 ${P(26, 30)}px var(--ui)">Software engineer</b><span style="font:${P(18, 22)}px var(--ui);color:#45505e">a person who builds computer programs</span></div>`,
    { u: P(3.4, 0), v: P(1.6, -1.7), cls: 'bank', z: 20, style: 'padding:20px 26px' });
  W(S('fuse1') + 0.8); fadeIn(job, go(0.5), 0.5, { shift: [0, 0.15] });
  // the checklist
  const ITEMS = [['📢', 'Job posted'], ['📄', 'Applications arrived'], ['🎥', '4 video interviews'], ['🖼️', 'Face matches the photo'],
    ['🔎', 'Background check: clear'], ['✉️', 'References: by email'], ['💻', 'Hired · laptop sent']];
  const list = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>Hiring checklist</div><div class="ck-rows" style="padding:10px 22px 16px"></div>`,
    { u: P(3.4, 0), v: P(-0.4, -3.6), w: P(6.4, 7.2), cls: 'bank', z: 21, props: { n: 0 } });
  {
    const rows = list.node.querySelector('.ck-rows'); let last = -1;
    list.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      rows.innerHTML = ITEMS.map(([ic, s], i) => `<div style="display:flex;align-items:center;gap:12px;padding:7px 0;font:${P(18, 22)}px var(--ui);opacity:${i < n ? 1 : 0.25}"><span style="width:28px">${i < n ? check('#15803d', 24) : ''}</span><span>${ic} ${s}</span></div>`).join(''); };
  }
  W(S('fuse2')); t = go(0.5); fadeOut(job, t, 0.3); fadeIn(list, t + 0.1, 0.5, { shift: [0, 0.15] });
  [['fuse2', 0.35, 1], ['fuse2', 0.75, 2], ['fuse3', 0.3, 3], ['fuse4', 0.55, 4], ['fuse5', 0.6, 5], ['fuse6', 0.6, 6], ['fuse7', 0.5, 7]]
    .forEach(([id, f, n]) => to(list, S(id) + dur(id) * f, 0.05, { n }));
  // the video interview and the photo (fuse3-fuse4)
  const vi = tile(3, 'Applicant', { w: P(3.0, 3.4), h: P(1.9, 2.1), u: P(-3.4, 0), v: P(-2.2, 1.6), z: 22, o: 0 });
  const photo = el(`<div class="col center" style="align-items:center;gap:6px"><div style="width:120px;height:120px;border-radius:12px;overflow:hidden;background:#dfe6ee;border:4px solid #fff;box-shadow:0 6px 18px rgba(0,0,0,.4)"><img src="${art}cast/p3_a.png" style="width:100%;height:100%;object-fit:cover;object-position:top"></div><span class="hd" style="font-size:12px">Photo on the application</span></div>`,
    { u: P(-0.9, 2.7), v: P(-2.2, 1.6), z: 22 });
  W(S('fuse3') + 0.2); fadeIn(vi, go(0.5), 0.5, { scale: 0.9 }); talk(vi, X.now, S('fuse4') + 1.5, 0);
  W(S('fuse4') + 0.3); fadeIn(photo, go(0.5), 0.5, { scale: 0.8 });
  const box = el(`<div class="col center" style="align-items:center;gap:6px"><span style="font-size:${P(64, 70)}px">📦</span><span class="ui" style="font-size:${P(17, 20)}px">to the address he gave</span></div>`, { u: P(-1.8, -2.4), v: P(-2.2, 1.4), z: 23 });
  W(S('fuse7') + dur('fuse7') * 0.55); t = go(0.8); fadeOut(vi, t, 0.4); fadeOut(photo, t, 0.4); fadeIn(box, t + 0.3, 0.5, { shift: [0.6, 0] });
  to(box, t + 1.2, 1.2, { du: P(-3.5, 3.5), o: 0 }, 'in');

  // =====================================================================  3. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const green = el(`<span class="lbl ui" style="font-size:${P(20, 22)}px;color:${COL.green}">${check(COL.green, 24)}Every check is green</span>`, { u: 0, v: P(2.5, 2.6), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-0.65, -0.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 }); fadeIn(green, t + 0.6, 0.4);
  W(S('turn') + dur('turn') * 0.6); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  4. THE EVENING, MINUTE BY MINUTE (security room)
  W(S('act1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([shade, qt, qs, ring, green, off, tag, list], t);
  const ck2 = clock(P(-4.3, 0), P(2.6, 5.3), P(64, 64));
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
  const log = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>Security team · live log</div><div class="lg" style="padding:8px 18px 14px"></div>`,
    { u: P(1.4, 0), v: P(-0.4, -1.4), w: P(10.4, 7.6), cls: 'bank', z: 30, props: { n: 0 } });
  {
    const box2 = log.node.querySelector('.lg'); let last = -1;
    const col = { r: '#b91c1c', b: '#1d4ed8', g: '#6b7785', k: '#15803d' };
    log.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      box2.innerHTML = LOG.slice(Math.max(0, n - P(6, 6)), n).map(([, m, ic, s, c], i, a) => `<div style="display:flex;gap:12px;align-items:flex-start;padding:8px 0;border-bottom:1px solid #eef1f4;font:${P(18, 21)}px/1.3 var(--ui);${i === a.length - 1 ? 'background:#fff7e0' : ''}"><b style="font-family:var(--hud);color:${col[c]};min-width:56px">${hm(m)}</b><span>${ic}</span><span style="color:${c === 'k' ? col.k : '#1f2a37'};${c === 'k' ? 'font-weight:700' : ''}">${s}</span></div>`).join(''); };
  }
  fadeIn(log, t + 0.2, 0.5, { shift: [0, 0.15] });
  LOG.forEach(([id, m], i) => { to(log, S(id) + 0.2, 0.05, { n: i + 1 }); to(ck2, S(id) + 0.2, 0.6, { m }); });
  set(ck2, S('act2'), { alarm: 1 }); set(ck2, S('act9'), { alarm: 0 });

  // =====================================================================  5. THE TRUTH (who was he?)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([ck2, log], t);
  const who = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">The company says</span>${line('A skilled worker from North Korea', COL.ink, P(38, 34))}</div>`,
    { u: 0, v: P(2.4, 4.6), z: 31 });
  set(who, t, { o: 0 }); fadeIn(who, t + 0.6, 0.6, { shift: [0, 0.15] });
  const id = el(`<div class="lbl" style="gap:22px;align-items:center"><div style="position:relative;width:150px;height:150px;border-radius:14px;overflow:hidden;background:#dfe6ee"><img src="${art}cast/p3_a.png" style="width:100%;height:100%;object-fit:cover;object-position:top"><span class="chip small f-red hd" style="position:absolute;left:6px;bottom:6px;font-size:11px">AI-changed</span></div>` +
    `<div class="col" style="gap:8px;color:#1f2a37"><span class="hd" style="font-size:12px;color:#6b7785">Identity used</span><b style="font:700 ${P(24, 26)}px var(--ui)">A real person's name and past</b><span style="font:${P(18, 21)}px var(--ui);color:#b91c1c">stolen</span></div></div>`,
    { u: 0, v: P(-0.2, 1.4), cls: 'bank', z: 31, style: 'padding:20px 26px' });
  W(S('rev2') + 0.2); fadeIn(id, go(0.6), 0.6, { scale: 0.9 });
  const facts = [['rev3', '🎥 The face matched the photo. The video was not said to be faked.'], ['rev4', '🔎 The background check was clear, because the identity was real.'],
    ['rev5', '📦 The laptop went to a “laptop farm”: a place that receives laptops for someone else.']]
    .map(([id2, s], i) => el(`<span class="ui" style="font-size:${P(19, 21)}px;white-space:normal;width:${P(880, 700)}px;display:block">${s}</span>`, { u: 0, v: P(-2.0 - i * 0.85, -1.4 - i * 1.25), cls: 'chip s-ice', z: 31 }));
  facts.forEach((f, i) => { W(S(['rev3', 'rev4', 'rev5'][i]) + 0.2); fadeIn(f, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  6. HOW IT ENDED (timeline)
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([who, id, ...facts], t);
  const STOPS = [['end1', '15 July', 'Stopped in time. No data taken.'], ['end2', 'Next days', 'Shared with Mandiant and the FBI'], ['end3', 'Confirmed', 'A fake worker from North Korea'], ['end4', '23 July 2024', 'The company warns the world']];
  const TL_W = P(11.6, 0), TL_H = P(0, 7.4), TL0 = P([-5.8, 1.6], [-2.6, 4.6]);
  const tline = el(`<div style="position:relative;width:${P(TL_W * 100, 8)}px;height:${P(8, TL_H * 100)}px;background:#2a3b57;border-radius:4px"><div class="fill" style="position:absolute;left:0;top:0;${P('height:100%;width:0', 'width:100%;height:0')};background:${COL.gold};border-radius:4px"></div></div>`,
    { u: P(0, TL0[0]), v: P(TL0[1], TL0[1] - TL_H / 2), z: 30, props: { f: 0 }, fn: (tt, st, n) => { n.querySelector('.fill').style[P('width', 'height')] = st.f * 100 + '%'; } });
  const stops = STOPS.map(([, d, s], i) => {
    const pos = P([TL0[0] + i * TL_W / 3, TL0[1]], [TL0[0], TL0[1] - i * TL_H / 3]);
    const dot = el(`<i style="display:block;width:26px;height:26px;border-radius:50%;background:${COL.gold};box-shadow:0 0 0 8px rgba(251,191,36,.2)"></i>`, { u: pos[0], v: pos[1], z: 31 });
    const txt = el(`<div class="col${P(' center', '')}" style="${P('align-items:center;', '')}gap:6px;white-space:normal;width:${P(260, 440)}px"><span class="hd" style="font-size:${P(17, 22)}px;color:${COL.gold}">${d}</span><span style="font-family:var(--disp);font-size:${P(21, 27)}px">${s}</span></div>`,
      { u: P(pos[0], pos[0] + 0.45), v: P(pos[1] - 1.0, pos[1]), anchor: P('c', 'l'), z: 31 });
    return [dot, txt];
  });
  set(tline, t, { o: 1 });
  STOPS.forEach(([id2], i) => { const tt = S(id2) + 0.2; to(tline, tt, 0.6, { f: i / 3 }); fadeIn(stops[i][0], tt + 0.4, 0.4, { scale: 0.4 }); fadeIn(stops[i][1], tt + 0.5, 0.4, { shift: [0, 0.12] }); });
  const rules = el(`<div class="col" style="gap:12px;white-space:normal;width:${P(1000, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.green}">New rules</span>` +
    `<span class="lbl ui" style="font-size:${P(21, 23)}px">📦 New laptops go to a nearby delivery shop: show a photo ID card</span><span class="lbl ui" style="font-size:${P(21, 23)}px">📞 Every reference gets a phone call</span></div>`,
    { u: 0, v: P(-2.3, -4.7), cls: 'chip s-green', z: 31 });
  W(S('end5') + 0.2); fadeIn(rules, go(0.6), 0.6, { shift: [0, 0.15] });

  // =====================================================================  7. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([tline, ...stops.flat(), rules], t);
  const tr1 = el(line('He did not break in.', COL.ink, P(44, 38)), { u: 0, v: P(2.4, 4.2), z: 31 });
  const tr2 = el(line('He came in through hiring.', COL.red, P(44, 38)), { u: 0, v: P(1.4, 3.1), z: 31 });
  W(S('trick2')); fadeIn(tr1, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('trick2') + dur('trick2') * 0.5); fadeIn(tr2, go(0.5), 0.5, { shift: [0, 0.12] });
  const small = ITEMS.slice(2, 6).map(([ic, s], i) => el(`<span class="lbl ui" style="font-size:${P(18, 21)}px">${check(COL.green, 22)}${ic} ${s}</span>`,
    { u: P(-4.3 + (i % 2) * 7.0, 0), v: P(-0.6 - Math.floor(i / 2) * 1.2, 0.8 - i * 1.15), anchor: P('l', 'c'), cls: 'chip s-green', z: 31 }));
  const each = el(`<i class="em" style="font-size:${P(22, 24)}px;color:#eef2f7">Each check looked at one small thing. Each one passed.</i>`, { u: 0, v: P(-3.4, -4.6), z: 31 });
  W(S('trick3')); t = go(0.9); small.forEach((x, i) => fadeIn(x, t + i * 0.2, 0.4, { scale: 0.85 })); fadeIn(each, t + 0.8, 0.5);

  // =====================================================================  8. BEFORE THE LAPTOP LEAVES (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([tr1, tr2, ...small, each], t);
  const off2 = X.office(1); set(off2, t, { o: 1 });
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  set(imag, t, { o: 1 });
  const NEW = [['back2', '📞', 'Phone every reference: not email alone'], ['back3', '🌐', 'Look at public pages: empty ones are a warning'], ['back4', '🪪', 'Laptop only where a photo ID card is checked']];
  const nl = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>Hiring checklist · new steps</div><div class="nr" style="padding:10px 22px 16px"></div>`,
    { u: P(3.4, 0), v: P(-0.2, -3.4), w: P(6.6, 7.4), cls: 'bank', z: 21, props: { n: 0 } });
  { const r = nl.node.querySelector('.nr'); let last = -1;
    nl.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      r.innerHTML = NEW.slice(0, n).map(([, ic, s], i) => `<div style="display:flex;gap:12px;align-items:center;padding:9px 0;font:${P(19, 22)}px var(--ui);${i === n - 1 ? 'background:#f0fdf4' : ''}">${check('#15803d', 24)}<span>${ic} ${s}</span></div>`).join(''); }; }
  fadeIn(nl, t + 0.4, 0.5, { shift: [0, 0.15] });
  NEW.forEach(([id2], i) => to(nl, S(id2) + 0.3, 0.05, { n: i + 1 }));
  const doubt = el(`<span class="ui" style="display:block;font-size:${P(21, 23)}px;white-space:normal;width:${P(560, 640)}px">🕒 A doubt now has time to appear, <b>before</b> the laptop leaves.</span>`,
    { u: P(3.4, 0), v: P(-3.2, -5.9), cls: 'chip s-gold', z: 22 });
  W(S('back5') + 0.2); fadeIn(doubt, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  9. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([off2, imag, nl, doubt], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 36)}px">The fake job applicant</div>` +
    `<div class="disp" style="font-size:${P(28, 26)}px;color:${COL.gold}">they do not break in: they apply</div></div>`, { u: 0, v: P(1.8, 3.8), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const how = [['idea3', '🏠', 'A remote job, interviews only on video'], ['idea4', '🪪', 'A stolen identity + a photo changed by AI'], ['idea5', '💻', 'Once hired: a laptop, an account, trust']]
    .map(([id2, ic, s], i) => el(`<span class="lbl ui" style="font-size:${P(21, 24)}px"><span style="font-size:30px">${ic}</span>${s}</span>`, { u: 0, v: P(0.2 - i * 1.1, 1.6 - i * 1.3), cls: 'chip s-ice', z: 31 }));
  how.forEach((h, i) => { W(S(['idea3', 'idea4', 'idea5'][i]) + 0.1); fadeIn(h, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const fbi = el(`<div class="col center" style="align-items:center;gap:12px;white-space:normal;width:${P(940, 720)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">FBI warnings</span>` +
    `<span class="ui" style="font-size:${P(22, 25)}px">Since 2022: North Korean workers apply with false identities.</span><span class="ui" style="font-size:${P(22, 25)}px;color:${COL.red}">January 2025: some steal company data, then ask for money.</span></div>`,
    { u: 0, v: P(-0.4, -0.3), cls: 'chip', z: 31 });
  W(S('idea6')); t = go(0.5); [...how, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(fbi, t + 0.3, 0.6, { scale: 0.9 });
  const SIGNS = ['✉️ References only by email', '☎️ Phone numbers over the internet', '🌐 Almost nothing online', '📦 Delivery address ≠ home', '🎥 Camera off or background blurred'];
  const signT = el(`<span class="hd" style="font-size:${P(16, 22)}px">Warning signs for H R</span>`, { u: 0, v: P(2.6, 4.6), z: 31 });
  const signIt = SIGNS.map((s, i) => el(`<span class="ui" style="font-size:${P(19, 23)}px">${s}</span>`, { u: P(i < 3 ? -3.6 + i * 3.6 : -1.8 + (i - 3) * 3.6, 0), v: P(i < 3 ? 1.2 : 0.0, 3.4 - i * 1.0), cls: 'chip f-red', z: 32 }));
  W(S('idea8')); t = go(0.5); fadeOut(fbi, t, 0.4); fadeIn(signT, t + 0.2, 0.4);
  signIt.forEach((s, i) => fadeIn(s, (i < 3 ? S('idea9') + i * dur('idea9') / 3 : S('idea10') + (i - 3) * dur('idea10') / 2) + 0.1, 0.35, { scale: 1.3 }));
  const DEF = ['📞 Phone every reference', '🪪 Check the ID card against the face', '📦 Equipment only to a checked address, after all checks', '🛡️ One small doubt? Tell security before day one'];
  const defIt = DEF.map((s, i) => el(`<span class="lbl ui" style="font-size:${P(20, 23)}px;white-space:normal;width:${P(800, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(-0.6 - i * 0.82, -1.9 - i * 1.15), cls: 'chip s-green', z: 32 }));
  const defT = el(`<span class="hd" style="font-size:${P(16, 22)}px;color:${COL.green}">The defence</span>`, { u: 0, v: P(0.05, -1.1), z: 32 });
  W(S('idea11') - 0.1); t = go(0.4); fadeIn(defT, t, 0.4); fadeIn(defIt[0], t + 0.1, 0.4, { shift: [0, 0.12] });
  W(S('idea11') + dur('idea11') * 0.5); fadeIn(defIt[1], go(0.4), 0.4, { shift: [0, 0.12] });
  W(S('idea12') + 0.1); fadeIn(defIt[2], go(0.4), 0.4, { shift: [0, 0.12] });
  W(S('idea13') + 0.1); fadeIn(defIt[3], go(0.4), 0.4, { shift: [0, 0.12] });
  // on the laptop the signs move up to make room for the defence
  signIt.forEach(s => to(s, S('idea11') - 0.1, 0.5, { dv: P(1.6, 0) }));
  to(signT, S('idea11') - 0.1, 0.5, { dv: P(1.4, 0) });
  if (K.portrait) { signIt.forEach(s => fadeOut(s, S('idea11') - 0.2, 0.3)); fadeOut(signT, S('idea11') - 0.2, 0.3); }

  // =====================================================================  10. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, fbi, signT, ...signIt, defT, ...defIt], t);
  const qq = el(`<div class="col center" style="align-items:center;gap:14px"><span class="lbl ui" style="font-size:${P(24, 24)}px;color:${COL.green}">${check(COL.green, 28)}${check(COL.green, 28)}${check(COL.green, 28)}</span>${line('When every check says yes, you can still be wrong.', COL.gold, P(36, 32))}</div>`,
    { u: 0, v: P(1.4, 2.2), z: 30, style: 'white-space:normal;width:' + P(1100, 720) + 'px;text-align:center' });
  W(S('close2') + 0.1); fadeIn(qq, go(0.6), 0.6, { shift: [0, 0.15] });
  const dc3 = dur('close3');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(-0.6, -0.4) - j * P(1.0, 1.1), cls: 'disp', z: 30, style: `font-size:${P(41, 36)}px;color:${c}` }));
  words.forEach((w, j) => { W(S('close3') + dc3 * j / 3 - 0.1); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close3') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">The New Colleague</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Source: KnowBe4 blog, 23 July 2024, FAQ of 25 July 2024 and hiring changes of 19 October 2024. Concept: FBI warnings 2022 and January 2025.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The screens, the checklist and the log are rebuilt; the faces are illustrations, not the real people. The new hiring steps at the end are imagined as a scene: they are the company's own published changes.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); [qq, ...words].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
