// reddit-2023 "The Mistake That Was Reported". Form: the one who spoke up. No map.
// Facts: lessons/reddit-2023/facts.md (Reddit's post, 9 Feb 2023, as reported by BleepingComputer, Duo Decipher, Sophos).
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip } = K;
  const X = kit(K), { W, go, check, cross } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;

  // a sign-in page (real or fake); props: pw (0..1 typed), code (0..1 typed), red (0..1 shows "copy")
  const signPage = (title, u, v, w) => el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span><span class="adr">🔒 ${title}</span></div>
    <div style="padding:18px 24px;display:flex;flex-direction:column;gap:10px;color:#1f2a37;position:relative">
      <b style="font:700 ${P(20, 22)}px var(--ui)">Staff sign-in</b>
      <div class="f1" data-literal style="border:2px solid #cfd6df;border-radius:8px;padding:8px 12px;font:18px var(--ui)">name@company</div>
      <div class="f2" style="border:2px solid #cfd6df;border-radius:8px;padding:8px 12px;font:18px var(--ui);min-height:40px"></div>
      <div class="f3" style="border:2px solid #cfd6df;border-radius:8px;padding:8px 12px;font:18px var(--ui);min-height:40px;color:#6b7785"></div>
      <div style="background:#ff4500;color:#fff;border-radius:8px;padding:8px;text-align:center;font:700 17px var(--ui)">Sign in</div>
      <span class="cp stamp" style="position:absolute;right:14px;top:12px;transform:rotate(-8deg);font-size:18px;opacity:0">Copy</span></div>`,
    { u, v, w, cls: 'bank', z: 31, props: { pw: 0, code: 0, red: 0 }, fn: (tt, st, n) => {
      n.querySelector('.f2').textContent = '●'.repeat(Math.round(10 * st.pw)) || 'password';
      n.querySelector('.f2').style.color = st.pw > 0 ? '#1f2a37' : '#9aa5b4';
      if (K.rtl) n.querySelector('.f3').toggleAttribute('data-literal', st.code > 0);
      n.querySelector('.f3').textContent = st.code > 0 ? '482 913'.slice(0, Math.round(7 * st.code)) : 'second-check code';
      n.querySelector('.cp').style.opacity = st.red; } });

  // =====================================================================  1. ONE MISTAKE
  const p0 = signPage('staff sign-in', 0, P(0.6, 1.6), P(6.0, 7.0));
  W(S('open1') - 0.2); t = go(0.5); fadeIn(p0, t, 0.5, { scale: 0.92 }); to(p0, t + 0.4, Math.max(1, dur('open1') - 0.6), { pw: 1 }, 'linear');
  const told = el(`<span class="lbl ui" style="font-size:${P(24, 26)}px;color:${COL.green}">📣 …then told the company, soon after</span>`, { u: 0, v: P(-2.6, -2.6), cls: 'chip s-green', z: 31 });
  W(S('open2') + 0.3); fadeIn(told, go(0.5), 0.5, { shift: [0, 0.12] });
  const when = el(`<span class="hd" style="font-size:${P(18, 20)}px;color:${COL.gold}">Reddit · February 2023</span>`, { u: 0, v: P(3.2, 5.2), z: 31 });
  W(S('open3') + 0.2); fadeIn(when, go(0.5), 0.5);
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(52, 38)}px;white-space:normal;width:${P(1000, 700)}px;text-align:center">The Mistake That Was Reported</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 33 });
  W(S('open4') - 0.3); t = go(0.4); [p0, told, when].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. A SUNDAY EVENING (the real sign-in page)
  const ck = X.hud(`<div class="col"><span class="hd" style="font-size:${P(15, 13)}px;color:${COL.gold}">Sunday 5 February 2023</span><span class="hd" style="font-size:${P(22, 18)}px">late evening</span></div>`);
  W(S('place1') - 0.5); t = go(0.5); fadeOut(tc, t, 0.4); fadeIn(ck, t + 0.2, 0.5, { shift: [0.2, 0] });
  const real = signPage("Reddit's staff sign-in (the real one)", P(-3.3, 0), P(-0.3, 1.8), P(5.8, 7.0));
  const intra = el(`<span class="ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(520, 660)}px;display:block">🏢 One sign-in page opens the company's inside network, the <b>intranet</b>.</span>`, { u: P(3.2, 0), v: P(0.6, -2.4), z: 31 });
  W(S('place2') + 0.2); t = go(0.6); fadeIn(real, t, 0.5, { scale: 0.92 }); fadeIn(intra, t + 0.3, 0.5);
  const two = el(`<span class="ui" style="font-size:${P(21, 23)}px;white-space:normal;width:${P(520, 660)}px;display:block">🔑 Password, then 🔢 a short code: the second check.</span>`, { u: P(3.2, 0), v: P(-0.9, -3.6), z: 31 });
  W(S('place3') + 0.1); t = go(1.6); fadeIn(two, t, 0.5); to(real, t, 0.8, { pw: 1 }, 'linear'); to(real, t + 0.8, 0.8, { code: 1 }, 'linear');

  // =====================================================================  3. THE MESSAGES (a copy of the page)
  W(S('mail1') - 0.2); t = go(0.5); fadeOut(intra, t, 0.3); fadeOut(two, t, 0.3); set(real, t + 0.4, { pw: 0, code: 0 });
  const msg = el(`<div class="col" style="gap:8px;width:${P(560, 660)}px"><span class="hd" style="font-size:${P(14, 17)}px;color:${COL.muted}">a message to staff · rebuilt</span><div class="bb them" style="font-size:${P(21, 23)}px;max-width:100%">Please sign in here to check your account: <u style="color:#1d4ed8">link</u></div></div>`,
    { u: P(3.2, 0), v: P(1.6, -2.2), z: 32 });
  W(S('mail1') + 0.4); fadeIn(msg, go(0.5), 0.5, { shift: [0, 0.12] });
  const phish = el(`<div class="col" style="gap:6px;white-space:normal;width:${P(560, 660)}px"><span class="hd" style="font-size:${P(16, 19)}px;color:${COL.red}">Phishing</span><span class="ui" style="font-size:${P(20, 22)}px">a trick to make you give away secrets, like passwords and codes</span></div>`,
    { u: P(3.2, 0), v: P(-0.2, -4.4), cls: 'chip s-red', z: 32 });
  W(S('mail2') + 0.2); fadeIn(phish, go(0.5), 0.5, { shift: [0, 0.12] });
  const fake = signPage('staff sign-in', P(3.2, 0), P(-0.6, -2.6), P(5.8, 7.0));
  W(S('mail4') - 0.1); t = go(0.7); fadeOut(msg, t, 0.3); fadeOut(phish, t, 0.3); fadeIn(fake, t + 0.2, 0.5, { scale: 0.92 });
  to(fake, S('mail4') + dur('mail4') * 0.6, 0.4, { red: 1 });
  W(S('mail5') + 0.1); t = go(Math.max(1.2, dur('mail5') - 0.2)); to(fake, t, (X.now - t) * 0.5, { pw: 1 }, 'linear'); to(fake, t + (X.now - t) * 0.5, (X.now - t) * 0.5, { code: 1 }, 'linear');

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const feel = el(`<i class="em" style="font-size:${P(22, 22)}px;color:#eef2f7">Something feels wrong.</i>`, { u: 0, v: P(-0.4, -0.3), z: 50 });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.5, -1.3), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.45); fadeIn(feel, go(0.5), 0.5);
  W(S('turn') + dur('turn') * 0.7); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. THE REPORT
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, feel, ring, real, fake, ck].forEach(x => fadeOut(x, t, 0.45));
  const chat = el(`<div class="bk-bar">Company chat · Security team</div><div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;font:${P(19, 21)}px var(--ui)">
    <div class="bb me m1" style="align-self:flex-end">I think I typed my password into a fake page. I am sorry.</div>
    <div class="bb them m2">Thank you for telling us so fast. We are on it.</div></div>`,
    { u: P(-2.6, 0), v: P(0.4, 1.6), w: P(7.2, 7.4), cls: 'bank', z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => { n.querySelector('.m1').style.opacity = st.a; n.querySelector('.m2').style.opacity = st.b; } });
  W(S('act2') + 0.1); t = go(0.6); fadeIn(chat, t, 0.5, { shift: [0, 0.15] }); to(chat, t + 0.3, 0.4, { a: 1 });
  const soon = el(`<span class="lbl ui" style="font-size:${P(21, 23)}px;color:${COL.green}">${check(COL.green, 24)}Reported soon after being tricked</span>`, { u: P(3.6, 0), v: P(1.8, -1.4), cls: 'chip s-green', z: 31 });
  W(S('act3') + 0.2); fadeIn(soon, go(0.5), 0.5, { shift: [0, 0.12] });
  W(S('act4') + 0.1); to(chat, go(0.4), 0.4, { b: 1 });
  const acts = el(`<div class="col" style="gap:10px;white-space:normal;width:${P(480, 680)}px"><span class="lbl ui" style="font-size:${P(20, 22)}px">🚪 Intruder's access removed</span><span class="lbl ui" style="font-size:${P(20, 22)}px">🔍 Finding out what happened</span></div>`,
    { u: P(3.6, 0), v: P(0.2, -3.2), cls: 'chip s-ice', z: 31 });
  W(S('act5') + 0.2); fadeIn(acts, go(0.5), 0.5, { shift: [0, 0.12] });

  // =====================================================================  6. WHAT WAS REACHED (a board)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([chat, soon, acts], t);
  const already = el(line('But the attacker had already got in.', COL.red, P(34, 30)), { u: 0, v: P(3.2, 5.4), z: 31, style: 'white-space:normal;width:' + P(1100, 700) + 'px;text-align:center' });
  set(already, t, { o: 1 });
  const ROWS = [['rev2', '📄', 'Some inside documents', 'r'], ['rev2', '💻', 'Some computer code', 'r'], ['rev4', '📊', 'Some inside work screens and business tools', 'r'],
    ['rev5', '📇', 'Contact details: company contacts, hundreds of past and present staff', 'r'], ['rev6', '📢', 'Some information about advertisers', 'r'], ['rev7', '✅', 'No sign that users’ passwords or accounts were reached', 'k']];
  const board = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>What the attacker reached</div><div class="rw" style="padding:8px 20px 14px"></div>`,
    { u: 0, v: P(-0.3, 0.2), w: P(10.4, 7.6), cls: 'bank', z: 31, props: { n: 0 } });
  { const r = board.node.querySelector('.rw'); let last = -1;
    board.fn = (tt, st) => { const n = Math.floor(st.n + 1e-6); if (n === last) return; last = n;
      r.innerHTML = ROWS.slice(0, n).map(([, ic, s, k], i) => `<div style="display:flex;gap:12px;align-items:center;padding:8px 0;border-bottom:1px solid #eef1f4;font:${P(19, 21)}px/1.3 var(--ui);color:${k === 'k' ? '#15803d' : '#b91c1c'};${k === 'k' ? 'font-weight:700;' : ''}${i === n - 1 ? 'background:#fff7e0' : ''}"><span style="font-size:24px">${ic}</span>${s}</div>`).join(''); }; }
  set(board, t, { o: 1 });
  [1, 2, 3, 4, 5, 6].forEach((n, i) => to(board, S(ROWS[i][0]) + (i === 1 ? dur('rev2') * 0.6 : 0.3), 0.05, { n }));
  const codeDef = el(`<i class="em" style="font-size:${P(19, 21)}px;color:#eef2f7">Code: the instructions that make a website work</i>`, { u: 0, v: -VH / 2 + P(0.5, 0.9), z: 32 });
  W(S('rev3') + 0.1); fadeIn(codeDef, go(0.4), 0.4); fadeOut(codeDef, S('rev4'), 0.3);
  const notPerfect = el(`<i class="em" style="font-size:${P(21, 22)}px;color:${COL.gold}">The story is not perfect: some inside files were still reached.</i>`, { u: 0, v: -VH / 2 + P(0.5, 0.9), z: 32, style: 'white-space:normal;width:' + P(1100, 700) + 'px;text-align:center' });
  W(S('rev8') + 0.1); fadeIn(notPerfect, go(0.5), 0.5);

  // =====================================================================  7. HOW IT ENDED
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([already, board, notPerfect], t);
  const post = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>9 February 2023 · a post to everyone</div><div style="padding:20px 26px;display:flex;flex-direction:column;gap:10px;color:#1f2a37"><span class="hd" style="font-size:12px;color:#6b7785">From Reddit's top technology boss</span><b style="font:700 ${P(26, 28)}px var(--disp)">We had a security incident. Here is what we know.</b></div>`,
    { u: 0, v: P(1.8, 3.2), w: P(9.0, 7.4), cls: 'bank', z: 31 });
  set(post, t, { o: 0 }); fadeIn(post, t + 0.3, 0.6, { shift: [0, 0.15] });
  const qa = el(`<div class="col" style="gap:10px;width:${P(800, 680)}px;font:${P(19, 21)}px var(--ui)"><div class="bb them q1">Was anyone fired?</div><div class="bb me q2" style="align-self:flex-end;background:#ff4500">He saw it as paying for one employee's safety lessons.</div></div>`,
    { u: 0, v: P(-1.0, -1.0), z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => { n.querySelector('.q1').style.opacity = st.a; n.querySelector('.q2').style.opacity = st.b; } });
  W(S('end2') + 0.1); t = go(0.5); set(qa, t, { o: 1 }); to(qa, t, 0.4, { a: 1 }); to(qa, S('end2') + dur('end2') * 0.45, 0.4, { b: 1 });
  const notFired = el(`<i class="em" style="font-size:${P(20, 22)}px;color:#eef2f7">One report: the employee was not fired.</i>`, { u: 0, v: P(-3.0, -4.4), z: 31 });
  W(S('end3') + 0.1); fadeIn(notFired, go(0.5), 0.5);

  // =====================================================================  8. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([post, qa, notFired], t);
  const r2 = signPage("staff sign-in", P(-3.3, 0), P(-0.2, 2.6), P(5.6, 6.6)), f2 = signPage('staff sign-in', P(3.3, 0), P(-0.2, -2.4), P(5.6, 6.6));
  const lr = el(`<span class="hd" style="font-size:${P(16, 18)}px;color:${COL.green}">the real page</span>`, { u: P(-3.3, 0), v: P(2.7, 5.4), z: 32 });
  const lf = el(`<span class="hd" style="font-size:${P(16, 18)}px;color:${COL.red}">the copy</span>`, { u: P(3.3, 0), v: P(2.7, 0.4), z: 32 });
  const eq = el(`<span class="disp" style="font-size:54px">=</span>`, { u: 0, v: P(-0.2, 0.1), z: 32 });
  W(S('trick2') + 0.1); t = go(0.9); [r2, lr].forEach(x => fadeIn(x, t, 0.5)); [f2, lf].forEach(x => fadeIn(x, t + 0.3, 0.5)); fadeIn(eq, t + 0.6, 0.3);
  const exact = el(line('A fake page can look exactly right.', COL.gold, P(32, 28)), { u: 0, v: -VH / 2 + P(0.7, 1.0), z: 32 });
  W(S('trick3') + 0.1); fadeIn(exact, go(0.5), 0.5);
  const weak = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(1000, 700)}px;text-align:center"><span class="ui" style="font-size:${P(23, 24)}px">“People are often the weakest part of the security chain.”</span><span class="lbl ui" style="font-size:${P(24, 25)}px;color:${COL.green}">${check(COL.green, 26)}But this person reported it, themselves.</span></div>`,
    { u: 0, v: 0, cls: 'chip', z: 40 });
  const dimT = cover(1, 38);
  W(S('trick4')); t = go(0.6); to(dimT, t, 0.5, { o: 0.8 }); fadeOut(exact, t, 0.3); fadeIn(weak, t + 0.2, 0.5, { scale: 0.92 });

  // =====================================================================  9. IMAGINE
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([r2, f2, lr, lf, eq, weak, dimT], t);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  set(imag, t, { o: 1 });
  const msg2 = el(`<div class="bb them" style="font-size:${P(22, 24)}px">Please sign in here to check your account: <u style="color:#1d4ed8">link</u></div>`, { u: P(-3.0, 0), v: P(1.6, 4.0), z: 31, props: { x: 0 },
    fn: (tt, st, n) => { n.style.opacity = 1 - 0.55 * st.x; n.style.textDecoration = st.x > 0.5 ? 'line-through' : 'none'; } });
  set(msg2, t, { o: 1 });
  const stopNow = el(`<span class="lbl ui" style="font-size:${P(22, 24)}px">✋ Stops before typing anything</span>`, { u: P(-3.0, 0), v: P(0.2, 2.6), cls: 'chip s-gold', z: 31 });
  W(S('back2') + dur('back2') * 0.45); t = go(0.5); fadeIn(stopNow, t, 0.5, { shift: [0, 0.12] }); to(msg2, t, 0.4, { x: 1 });
  const ask = el(`<div class="bk-bar">Company chat · Security team</div><div style="padding:16px 20px;display:flex;flex-direction:column;gap:12px;font:${P(19, 21)}px var(--ui)"><div class="bb me m1" style="align-self:flex-end">Did you send this message?</div><div class="bb them m2">No. Please do not use the link. Send it to us.</div></div>`,
    { u: P(3.0, 0), v: P(-0.4, -1.8), w: P(6.4, 7.4), cls: 'bank', z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => { n.querySelector('.m1').style.opacity = st.a; n.querySelector('.m2').style.opacity = st.b; } });
  W(S('back3') + 0.2); fadeIn(ask, go(0.5), 0.5, { shift: [0, 0.15] });
  to(ask, S('back4'), 0.3, { a: 1 }); to(ask, S('back5'), 0.3, { b: 1 });

  // =====================================================================  10. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, msg2, stopNow, ask], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(42, 34)}px;white-space:normal;width:${P(1100, 720)}px;text-align:center">Real-time phishing</div>` +
    `<div class="disp" style="font-size:${P(26, 24)}px;color:${COL.gold}">the password and the code, stolen together</div></div>`, { u: 0, v: P(2.2, 4.4), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  // the relay: you -> fake page -> attacker -> real site, while the code is still valid
  const node = (ic, s, c) => `<div class="col center" style="align-items:center;gap:6px"><span style="font-size:${P(46, 42)}px">${ic}</span><span class="hd" style="font-size:${P(13, 15)}px;color:${c}">${s}</span></div>`;
  const arr = `<span style="font-size:${P(30, 26)}px;color:${COL.gold}">${K.rtl ? P('←', '↓') : '→'}</span>`;
  const relay = el(`<div class="lbl relay" style="gap:${P(26, 12)}px">${node('🧑‍💼', 'You', COL.ink)}${arr}${node('📄', 'Fake page', COL.red)}${arr}${node('🕵️', 'Attacker', COL.red)}${arr}${node('🏢', 'Real site', COL.green)}</div>`,
    { u: 0, v: P(0.2, K.rtl ? 0.9 : 1.4), z: 31, s: P(1, K.rtl ? 1 : 1.15) });
  const timer = el('', { u: 0, v: P(-1.5, K.rtl ? -2.6 : -0.4), z: 31, props: { k: 0 }, fn: (tt, st, n) => {
    const left = Math.max(0, Math.ceil(30 - 30 * st.k)); n.innerHTML = `<span class="lbl ui" style="font-size:${P(21, 23)}px">🔢 code <b class="num" style="color:${left ? COL.gold : COL.muted}" data-literal>482 913</b> · still valid for <b class="num" style="color:${COL.gold}">${left}s</b></span>`; } , cls: 'chip s-gold' });
  W(S('idea3') + 0.1); t = go(0.6); fadeIn(relay, t, 0.5, { scale: 0.9 }); fadeIn(timer, t + 0.5, 0.4); to(timer, t + 0.5, dur('idea3') + dur('idea4'), { k: 1 }, 'linear');
  const smsCode = el(`<span class="ui" style="font-size:${P(21, 23)}px">📱 Codes by text or by an app can be stolen this way.</span>`, { u: 0, v: P(-2.6, K.rtl ? -3.9 : -1.7), z: 31 });
  W(S('idea4') + 0.1); fadeIn(smsCode, go(0.5), 0.5);
  const key = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(1000, 700)}px;text-align:center"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">CISA · 2022</span><span class="ui" style="font-size:${P(23, 24)}px">🔑 Checks that resist phishing, like <b>security keys</b>: they only work on the real site.</span></div>`,
    { u: 0, v: P(-0.4, -0.4), cls: 'chip s-gold', z: 31 });
  W(S('idea5')); t = go(0.5); [relay, timer, smsCode].forEach(x => fadeOut(x, t, 0.4)); fadeIn(key, t + 0.3, 0.5, { scale: 0.9 });
  // the people half
  const people = el(`<div class="col center" style="align-items:center;gap:14px;white-space:normal;width:${P(1000, 700)}px;text-align:center"><span class="hd" style="font-size:${P(16, 20)}px">The other half: people</span>` +
    `<span class="disp p1" style="font-size:${P(32, 30)}px">Anyone can be tricked once.</span><span class="disp p2" style="font-size:${P(32, 30)}px;color:${COL.gold}">What matters is what happens next.</span></div>`,
    { u: 0, v: P(0.5, 1.6), z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => { n.querySelector('.p1').style.opacity = st.a; n.querySelector('.p2').style.opacity = st.b; } });
  W(S('idea6')); t = go(0.5); fadeOut(key, t, 0.4); fadeOut(name, t, 0.4); set(people, t + 0.3, { o: 1 });
  to(people, S('idea7'), 0.4, { a: 1 }); to(people, S('idea7') + dur('idea7') * 0.45, 0.4, { b: 1 });
  const minutes = el(`<div class="col" style="gap:10px;white-space:normal;width:${P(900, 680)}px"><span class="lbl ui" style="font-size:${P(21, 23)}px">⏱️ Reported fast → the attacker reaches less</span><span class="lbl ui m2" style="font-size:${P(21, 23)}px">🤝 Good companies do not punish fast reports</span></div>`,
    { u: 0, v: P(-1.8, -1.8), cls: 'chip s-green', z: 31, props: { b: 0 }, fn: (tt, st, n) => { n.querySelector('.m2').style.opacity = st.b; } });
  W(S('idea8') + 0.1); fadeIn(minutes, go(0.5), 0.5, { shift: [0, 0.12] }); to(minutes, S('idea9') + 0.1, 0.4, { b: 1 });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">` +
    ['🔗 A sign-in link in a message', '🔤 An address almost right', '🤔 A feeling something was off'].map(s => `<span class="chip small f-red hd" style="font-size:${P(16, 20)}px">${s}</span>`).join('') + '</div>', { u: 0, v: P(1.6, 2.6), z: 32 });
  W(S('idea10')); t = go(0.5); fadeOut(people, t, 0.4); fadeOut(minutes, t, 0.4); fadeIn(signs, t + 0.2, 0.5, { scale: 1.2 });
  const DEF = [['idea11', '🌐 Open sign-in pages yourself, never from a link in a message'], ['idea12', '📣 Already typed something? Tell security at once. No shame. Just speed.']];
  const dIt = DEF.map(([id, s], i) => el(`<span class="lbl ui" style="font-size:${P(22, 24)}px;white-space:normal;width:${P(900, 680)}px">${check(COL.green, 24)}${s}</span>`, { u: 0, v: P(-0.2 - i * 1.2, -0.4 - i * 1.7), cls: 'chip s-green', z: 32 }));
  dIt.forEach((x, i) => { W(S(DEF[i][0]) + 0.1); fadeIn(x, go(0.5), 0.5, { shift: [0, 0.12] }); });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, signs, ...dIt], t);
  const c2 = el(`<span class="ui" style="font-size:${P(25, 25)}px;white-space:normal;width:${P(1000, 700)}px;display:block;text-align:center">Typed something into a page, and it feels wrong? Tell the security team right away.</span>`, { u: 0, v: P(2.2, 3.4), z: 30 });
  W(S('close2') + 0.1); fadeIn(c2, go(0.5), 0.5, { shift: [0, 0.12] });
  const dc3 = dur('close3');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(-0.2, -0.2) - j * P(1.0, 1.1), cls: 'disp', z: 31, style: `font-size:${P(41, 36)}px;color:${c}` }));
  words.forEach((w, j) => { W(S('close3') + dc3 * j / 3 - 0.1); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close3') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">The Mistake That Was Reported</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Source: Reddit's post of 9 February 2023, as reported by BleepingComputer, Duo Decipher and Sophos. Concept: CISA fact sheet on phishing-resistant checks, October 2022.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The pages, messages and chats are rebuilt; the real wording was not published. The ending is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); [c2, ...words].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
