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

  // =====================================================================  1. THE NUMBER
  const num = el('', { u: 0, v: P(1.4, 2.4), cls: 'num', z: 30, style: `font-size:${P(150, 130)}px;color:${COL.red}`,
    fn: (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('open1')) / Math.max(0.5, dur('open1') - 0.2))); n.textContent = Math.round(209 * (1 - Math.pow(1 - a, 3))); } });
  set(num, S('open1') - 0.1, { o: 1 });
  const cap = el(`<i class="em" style="font-size:${P(24, 24)}px;color:#eef2f7;white-space:normal;display:block;width:${P(900, 700)}px;text-align:center">customer accounts reached by outsiders, at one company, in 2022</i>`, { u: 0, v: P(-0.3, 0.3), z: 30 });
  W(S('open2') + 0.3); fadeIn(cap, go(0.6), 0.6, { shift: [0, 0.12] });
  const other = el(`<span class="lbl ui" style="font-size:${P(22, 24)}px;color:${COL.green};white-space:normal;width:${P(800, 680)}px">${check(COL.green, 28)}Another company, the same kind of text: no sign that anyone got in.</span>`, { u: 0, v: P(-2.0, -2.0), cls: 'chip s-green', z: 30 });
  W(S('open3') + 0.5); fadeIn(other, go(0.6), 0.6, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(54, 38)}px">Same Trick, Two Endings</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.2); t = go(0.4); [num, cap, other].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. TWO COMPANIES (split screen)
  const hl = half(L0, 'Twilio', COL.ice), hr = half(R0, 'Cloudflare', COL.gold);
  const nl = head(L0, 'Twilio', COL.ice), nr = head(R0, 'Cloudflare', COL.gold);
  const date = el(`<span class="hd" style="font-size:${P(16, 15)}px;color:${COL.muted}">Summer 2022</span>`, { u: 0, v: VH / 2 - P(0.3, 0.3), z: 31 });
  W(S('place1') - 0.6); t = go(0.6); fadeOut(tc, t, 0.4); [hl, hr, nl, nr, date].forEach(x => fadeIn(x, t + 0.2, 0.5));
  const signIn = () => `<div class="col" style="gap:10px;width:${P(420, 460)}px;color:#1f2a37"><span class="hd" style="font-size:12px;color:#6b7785">Staff sign-in</span><div style="border:2px solid #cfd6df;border-radius:8px;padding:8px 12px;font:18px var(--ui)">name@company</div><div style="border:2px solid #cfd6df;border-radius:8px;padding:8px 12px;font:18px var(--ui)">●●●●●●●●</div><div style="background:#2d6cdf;color:#fff;border-radius:8px;padding:8px;text-align:center;font:700 17px var(--ui)">Sign in</div></div>`;
  const sl = card(L0, P(0.2, -0.2), signIn(), 'bank', { style: 'padding:18px 22px' }), sr = card(R0, P(0.2, -0.2), signIn(), 'bank', { style: 'padding:18px 22px' });
  W(S('place2') + 0.2); t = go(0.6); fadeIn(sl, t, 0.5, { shift: [0, 0.15] }); fadeIn(sr, t + 0.2, 0.5, { shift: [0, 0.15] });

  // =====================================================================  3. THE TEXT
  const sms = (pos, n, label) => el(`<div class="col" style="gap:10px;width:${P(470, 520)}px"><span class="hd" style="font-size:${P(14, 17)}px;color:${COL.muted}">${label}</span><div class="sms"></div></div>`,
    { u: pos[0], v: pos[1] + P(0.2, -0.4), z: 32, props: { n: 0 }, fn: (tt, st, node) => {
      const k = Math.floor(st.n + 1e-6); const b = node.querySelector('.sms'); if (b.dataset.k == k) return; b.dataset.k = k;
      b.innerHTML = Array.from({ length: Math.min(k, 4) }, (_, i) => `<div class="nt" style="display:flex;gap:10px;align-items:center;background:rgba(255,255,255,.12);border-radius:14px;padding:10px 12px;margin-bottom:8px;font:${P(16, 19)}px var(--ui)"><span style="font-size:22px">💬</span><span><b>Text message</b><br><span style="color:#c7d2e4">“Your password has expired…”</span></span></div>`).join('') +
        (k > 4 ? `<div class="hd" style="font-size:${P(14, 17)}px;color:${COL.gold}">+ ${n} more</div>` : ''); } });
  const smL = sms(L0, 'hundreds', 'Current and former employees');
  W(S('text1') + 0.2); t = go(0.5); fadeOut(sl, t, 0.3); fadeOut(sr, t, 0.3); fadeIn(smL, t + 0.2, 0.4); to(smL, t + 0.2, Math.max(1.5, dur('text1') - 0.6), { n: 6 }, 'linear');
  const msg = el(`<div class="col" style="gap:14px;width:${P(820, 720)}px"><span class="hd" style="font-size:${P(18, 20)}px;color:${COL.muted}">💬 Text message · looks like: the company's IT team</span>` +
    `<div class="bb them tx" style="font-size:${P(34, 34)}px;max-width:100%;min-height:${P(110, 150)}px;padding:20px 24px"></div><i class="em" style="font-size:${P(16, 18)}px">wording rebuilt: the exact words are not known</i></div>`,
    { u: 0, v: P(0.2, 0), z: 40, cls: 'chip', props: { y: 0, link: 0 }, fn: (tt, st, n) => {
      const s = 'Your password has expired. Please sign in here: '; const k = Math.round(s.length * st.y);
      n.querySelector('.tx').innerHTML = s.slice(0, k) + (st.link > 0.5 ? '<u style="color:#1d4ed8">sign-in link</u>' : ''); } });
  const veil = cover(1, 38);
  W(S('text2') + 0.1); t = go(0.5); to(veil, t, 0.5, { o: 0.7 }); fadeIn(msg, t, 0.5, { scale: 0.9 });
  W(S('text3')); t = go(Math.max(0.8, dur('text3') - 0.3)); to(msg, t, X.now - t, { y: 1 }, 'linear');
  const fake = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>🔒 sign-in page</div><div style="padding:16px 22px;position:relative">${signIn()}<span class="stamp" style="position:absolute;right:16px;top:20px;transform:rotate(-8deg);font-size:18px">Fake</span></div>`,
    { u: 0, v: P(-0.4, -0.6), cls: 'bank', z: 41 });
  W(S('text4') + 0.1); t = go(0.6); to(msg, t, 0.3, { link: 1 }); fadeOut(msg, t + 0.6, 0.3); fadeIn(fake, t + 0.6, 0.5, { scale: 0.9 });
  const smR = sms(R0, '100', 'More than 100 staff and family');
  W(S('text5') - 0.2); t = go(0.5); fadeOut(fake, t, 0.4); to(veil, t, 0.4, { o: 0 }); fadeIn(smR, t + 0.2, 0.4); to(smR, t + 0.2, Math.max(1.5, dur('text5') - 0.6), { n: 6 }, 'linear');

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-0.65, -0.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.7); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. ENDING ONE: TWILIO (left lights up)
  W(S('tw1') - 0.5); t = go(0.45); [shade, qt, qs, ring, smL, smR].forEach(x => fadeOut(x, t, 0.45));
  to(hr, t, 0.4, { o: 0.25 }); to(nr, t, 0.4, { o: 0.3 });
  const CH = [['tw1', '⌨️', 'Some employees typed their passwords into the fake page'], ['tw2', '🧰', 'Attackers enter the work tools, then customer information'], ['tw3', '📅', '4 August: Twilio finds out']];
  const chain = CH.map(([id, ic, s], i) => card(L0, P(1.7 - i * 1.15, 1.9 - i * 1.0), `<span class="lbl ui" style="font-size:${P(18, 20)}px;white-space:normal;width:${P(520, 600)}px"><span style="font-size:26px">${ic}</span>${s}</span>`, 'chip s-red'));
  chain.forEach((c, i) => { W(S(CH[i][0]) + 0.3); fadeIn(c, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const cnt = card(L0, P(-2.2, -1.7), '', '', { style: `font-family:var(--hud);font-weight:700;font-size:${P(64, 50)}px;color:${COL.red}` });
  cnt.fn = (tt, st, n) => { const a = Math.max(0, Math.min(1, (tt - S('tw4') - 0.3) / 2.5)); n.innerHTML = `${Math.round(125 + 84 * a)}<span style="font:600 ${P(18, 18)}px var(--ui);color:#eef2f7"> customer accounts reached</span>`; };
  W(S('tw4') + 0.1); fadeIn(cnt, go(0.4), 0.4);

  // =====================================================================  6. ENDING TWO: CLOUDFLARE (right lights up, minute by minute)
  W(S('cf1') - 0.4); t = go(0.5); to(hl, t, 0.5, { o: 0.25 }); to(nl, t, 0.5, { o: 0.3 }); [...chain, cnt].forEach(x => to(x, t, 0.5, { o: 0.25 }));
  to(hr, t, 0.5, { o: 1 }); to(nr, t, 0.5, { o: 1 });
  const TL = [['cf2', '0 min', '20 July: the texts arrive', 'g'], ['cf3', '+1 min', 'Staff are already reporting them (76 got the text)', 'k'],
    ['cf4', '+3 min', 'The fake site is blocked on company computers', 'k'], ['cf5', '+37 min', 'The fake site is taken down', 'k']];
  const tl = TL.map(([id, m, s, c], i) => card(R0, P(1.95 - i * 0.95, 1.9 - i * 0.95), `<span class="lbl ui" style="font-size:${P(18, 19)}px;white-space:normal;width:${P(560, 620)}px"><b class="num" style="color:${c === 'k' ? COL.green : COL.gold};min-width:74px">${m}</b>${s}</span>`, 'chip ' + (c === 'k' ? 's-green' : 's-gold')));
  tl.forEach((c, i) => { W(S(TL[i][0]) + 0.2); fadeIn(c, go(0.45), 0.45, { shift: [0, 0.12] }); });
  const three = card(R0, P(-1.95, -1.75), `<span class="lbl ui" style="font-size:${P(18, 19)}px;white-space:normal;width:${P(560, 620)}px">⌨️ Three people still typed their passwords…</span>`, 'chip s-red');
  W(S('cf6') + 0.2); fadeIn(three, go(0.5), 0.5, { shift: [0, 0.12] });
  const key = card(R0, P(-2.85, -2.6), `<span class="lbl ui" style="font-size:${P(19, 20)}px;white-space:normal;width:${P(560, 620)}px"><span style="font-size:32px">🔑</span><span>…but each has a <b>security key</b>: it only works with the real page.</span></span>`, 'chip f-gold', { style: 'color:#0a1220' });
  W(S('cf7') + 0.3); fadeIn(key, go(0.6), 0.6, { scale: 1.2 });
  const safe = el(`<span class="lbl ui" style="font-size:${P(21, 22)}px;color:${COL.green}">${check(COL.green, 26)}No sign that anyone got in. Nobody was blamed.</span>`, { u: 0, v: -VH / 2 + P(0.45, 0.45), cls: 'chip s-green', z: 42 });
  W(S('cf8') + 0.2); fadeIn(safe, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  7. THE TRICK (both halves again)
  W(S('tr1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([...chain, cnt, ...tl, three, key, safe, date], t);
  [hl, hr, nl, nr].forEach(x => set(x, t, { o: 1 }));
  const same = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(15, 18)}px;color:${COL.muted}">The same start</span><div class="bb them" style="font-size:${P(22, 24)}px">💬 “Your password has expired. Sign in here.” → fake page</div></div>`,
    { u: 0, v: P(0.2, 0), z: 40, cls: 'chip' });
  W(S('tr2') + 0.1); fadeIn(same, go(0.6), 0.6, { scale: 0.9 });
  const endL = card(L0, P(-2.2, -2.0), `<span class="lbl ui" style="font-size:${P(20, 21)}px;color:${COL.red}">${cross(COL.red, 24)}passwords alone → 209 accounts</span>`, 'chip s-red');
  const endR = card(R0, P(-2.2, -2.0), `<span class="lbl ui" style="font-size:${P(20, 21)}px;color:${COL.green}">${check(COL.green, 26)}reports in 1 minute + key → no entry</span>`, 'chip s-green');
  W(S('tr3') + 0.3); t = go(0.6); fadeIn(endL, t, 0.5, { shift: [0, 0.12] }); fadeIn(endR, t + 0.3, 0.5, { shift: [0, 0.12] });
  W(S('tr4')); t = go(0.5); to(hl, t, 0.5, { o: 0.3 }); to(nl, t, 0.5, { o: 0.4 }); to(endL, t, 0.5, { o: 0.4 }); to(endR, t, 0.4, { s: 1.1 });

  // =====================================================================  8. ONE REPORT (imagined)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([hl, hr, nl, nr, same, endL, endR], t);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  set(imag, t, { o: 1 });
  const first = el(`<div class="bb them" style="font-size:${P(22, 24)}px">💬 “Your password has expired. Please sign in here: <u>link</u>”</div>`, { u: 0, v: P(2.4, 4.4), z: 31, props: { x: 0 },
    fn: (tt, st, n) => { n.style.textDecoration = st.x > 0.5 ? 'line-through' : 'none'; n.style.opacity = 1 - 0.5 * st.x; } });
  set(first, t, { o: 1 });
  const own = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>🔒 your usual bookmark</div><div style="padding:16px 22px">${signIn()}</div>`, { u: P(-3.0, 0), v: P(-0.6, 0.9), cls: 'bank', z: 31 });
  W(S('back2') + 0.2); t = go(0.6); to(first, t, 0.4, { x: 1 }); fadeIn(own, t + 0.2, 0.5, { shift: [0, 0.15] });
  const chat = el(`<div class="bk-bar">Company chat · IT team</div><div style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;font:${P(18, 21)}px var(--ui)"><div class="bb me q1" style="align-self:flex-end"></div><div class="bb them q2"></div></div>`,
    { u: P(3.4, 0), v: P(-0.6, -3.6), w: P(6.0, 7.2), cls: 'bank', z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => {
      const s1 = 'I got a text saying my password has expired. Is it real?', s2 = 'No. Thank you. We are warning everyone now.';
      const q1 = n.querySelector('.q1'), q2 = n.querySelector('.q2');
      q1.textContent = s1.slice(0, Math.round(s1.length * st.a)); q1.style.display = st.a > 0 ? '' : 'none';
      q2.textContent = s2.slice(0, Math.round(s2.length * st.b)); q2.style.display = st.b > 0 ? '' : 'none'; } });
  W(S('back3') - 0.2); t = go(0.4); fadeIn(chat, t, 0.4, { shift: [0, 0.15] }); to(chat, S('back3'), Math.max(0.8, dur('back3') - 0.2), { a: 1 }, 'linear');
  to(chat, S('back4'), Math.max(0.6, dur('back4') - 0.2), { b: 1 }, 'linear');
  const warn = el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;color:${COL.green}">📣 Warning sent to everyone, in minutes</span>`, { u: 0, v: -VH / 2 + P(0.6, 0.9), cls: 'chip s-green', z: 32 });
  W(S('back5') + 0.2); fadeIn(warn, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  9. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, first, own, chat, warn], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 38)}px">Phishing</div>` +
    `<div class="disp" style="font-size:${P(28, 26)}px;color:${COL.gold}">by text message: “smishing”</div></div>`, { u: 0, v: P(2.0, 4.0), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  const flow = [['idea3', '💬', 'A message from “someone you trust”'], ['idea4', '🔗', 'A fake sign-in page, a perfect copy'], ['idea5', '🕵️', 'What you type goes to the thief']]
    .map(([id, ic, s], i) => el(`<span class="lbl ui" style="font-size:${P(21, 24)}px"><span style="font-size:30px">${ic}</span>${s}</span>`, { u: 0, v: P(0.3 - i * 1.1, 1.8 - i * 1.3), cls: 'chip s-ice', z: 31 }));
  flow.forEach((f, i) => { W(S(['idea3', 'idea4', 'idea5'][i]) + 0.1); fadeIn(f, go(0.5), 0.5, { shift: [0, 0.12] }); });
  const fbi = el(`<div class="col center" style="align-items:center;gap:10px"><span class="hd" style="font-size:${P(16, 20)}px">Crimes reported to the FBI in 2024</span><span class="num" style="font-size:${P(70, 60)}px;color:${COL.gold}">No. 1</span><span class="ui" style="font-size:${P(22, 24)}px">phishing · about 193,000 complaints</span></div>`, { u: 0, v: P(-0.6, -0.4), z: 31 });
  W(S('idea6')); t = go(0.5); [...flow, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(fbi, t + 0.3, 0.6, { scale: 0.85 });
  const STEPS = [['1', '⚠️', 'A message says something is wrong with your account'], ['2', '⏱️', 'It says hurry, and gives you a link'], ['3', '🔑', 'The link opens a fake page that asks for your password, sometimes a code']];
  const cw = P(3.9, 7.2), chh = P(2.4, 1.6);
  const stepIt = STEPS.map(([n, ic, s], i) => el(
    `<div class="${P('col', 'lbl')}" style="${P('align-items:center;text-align:center;', '')}gap:${P(10, 16)}px;white-space:normal;width:${cw * 100 - 40}px">` +
    `<span class="lbl" style="gap:10px"><span class="num" style="font-size:26px;color:${COL.gold}">${n}</span><span style="font-size:34px">${ic}</span></span>` +
    `<span class="ui" style="font-size:${P(19, 25)}px;line-height:1.3">${s}</span></div>`,
    { u: P(-4.15 + i * 4.15, 0), v: P(0.2, 2.6 - i * 1.85), cls: 'chip s-ice', z: 31, style: `height:${chh * 100}px;display:flex;align-items:center;justify-content:center` }));
  const stepT = el(`<span class="hd" style="font-size:${P(16, 22)}px">The three steps of the trick</span>`, { u: 0, v: P(2.1, 4.4), z: 31 });
  W(S('idea7')); t = go(0.5); fadeOut(fbi, t, 0.4); fadeIn(stepT, t + 0.2, 0.4);
  ['idea8', 'idea9', 'idea10'].forEach((id, i) => { W(S(id) + 0.1); fadeIn(stepIt[i], go(0.45), 0.45, { shift: [0, 0.15] }); });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">` +
    ['🔗 A link about your password', '⏱️ A rush', '🔤 An address that is almost right'].map(s => `<span class="chip small f-red hd" style="font-size:${P(16, 20)}px">${s}</span>`).join('') + '</div>', { u: 0, v: P(-2.4, -3.9), z: 32 });
  W(S('idea11') + 0.2); fadeIn(signs, go(0.5), 0.5, { scale: 1.2 });
  const DEF = ['🌐 Never sign in from a link in a message: open the page yourself', '🔑 Use the strongest second check you have: a security key cannot be fooled', '📣 Already typed it? Report at once. Fast reports save companies'];
  const defT = el(`<span class="hd" style="font-size:${P(16, 22)}px;color:${COL.green}">The defence</span>`, { u: 0, v: P(1.9, 3.6), z: 32 });
  const defIt = DEF.map((s, i) => el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(900, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(0.9 - i * 1.2, 2.3 - i * 1.6), cls: 'chip s-green', z: 32 }));
  W(S('idea12') - 0.2); t = go(0.5); [stepT, ...stepIt, signs].forEach(x => fadeOut(x, t, 0.4)); fadeIn(defT, t + 0.2, 0.4); fadeIn(defIt[0], t + 0.3, 0.5, { shift: [0, 0.12] });
  W(S('idea13') + 0.1); fadeIn(defIt[1], go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('idea14') + 0.1); fadeIn(defIt[2], go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  10. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, defT, ...defIt], t);
  const c2 = el(`<div class="col center" style="align-items:center;gap:14px;white-space:normal;width:${P(1100, 720)}px;text-align:center">${line('A text says to sign in?', COL.gold, P(38, 32))}<span class="ui" style="font-size:${P(24, 25)}px">Never use its link. Open the page yourself, and report the message.</span></div>`, { u: 0, v: P(1.6, 2.6), z: 30 });
  W(S('close2') + 0.1); fadeIn(c2, go(0.6), 0.6, { shift: [0, 0.15] });
  const c3 = el(`<span class="lbl ui" style="font-size:${P(22, 23)}px;white-space:normal;width:${P(900, 680)}px;color:${COL.green}">${check(COL.green, 26)}Already typed it? Tell someone at once. At Cloudflare, nobody was blamed.</span>`, { u: 0, v: P(-0.2, -0.4), cls: 'chip s-green', z: 30 });
  W(S('close3') + 0.1); fadeIn(c3, go(0.6), 0.6, { shift: [0, 0.12] });
  const dc4 = dur('close4');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(1.1, 1.2) - j * P(1.0, 1.1), cls: 'disp', z: 31, style: `font-size:${P(41, 36)}px;color:${c}` }));
  W(S('close4') - 0.3); t = go(0.4); fadeOut(c2, t, 0.4); fadeOut(c3, t, 0.4);
  words.forEach((w, j) => { W(S('close4') + dc4 * j / 3); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close4') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">Same Trick, Two Endings</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Sources: Cloudflare blog, 9 August 2022; Twilio incident report, August to October 2022. Concept: FBI Internet Crime Report 2024.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The text messages, pages and chats are rebuilt; the exact words were not published. The report at the end is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); words.forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
