// reddit-2023 "The Mistake That Was Reported". Form: the one who spoke up. No map.
// Facts: lessons/reddit-2023/facts.md (Reddit's post, 9 Feb 2023, as reported by BleepingComputer, Duo Decipher, Sophos).
// Illustrated scenes (rule 14): web/art/reddit-2023/sc01-sc04.png fill the frame with a slow push-in or pan; one big object at a time on top.
// Text: captions 6%+ of the frame height, object text 4%+. No lists: several items are shown one at a time.
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, U, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip } = K;
  const X = kit(K), { W, go } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });
  const GOLD = COL.gold, RED = '#FF8A80', GREEN = '#7EE0A0', MINT = '#7EE0C9', TXT = '#F6F8FB', MUTED = '#9fb0c4';

  // ---------- the illustrated scenes: full frame, slow push-in or pan through props zm, fx, fy.
  // The people are small in a wide room, so both laptop and phone crop onto them (zoom > 1).
  const IA = 1672 / 941, FW = VW * U, FH = VH * U;
  let pz = 8, curPic = null;
  function pic(n, init) {
    const it = el(`<div style="position:relative;width:${FW}px;height:${FH}px;overflow:hidden;background:${COL.navy}"><img src="${K.art}reddit-2023/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none;transform-origin:0 0"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(FW, FH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(FW - iw, FW / 2 - st.fx * iw)), y = Math.min(0, Math.max(FH - ih, FH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  function scene(t0, it, d = 0.5) { fadeIn(it, t0, d); if (curPic) fadeOut(curPic, t0 + d + 0.02, 0.05); curPic = it; return it; }
  const cut = (t0, it) => { set(it, t0, { o: 1 }); curPic = it; return it; };       // under a dip
  const drift = (it, t0, d, p) => to(it, t0, d, p, 'linear');
  // a picture behind a story/concept part (new crop, no faces under the cards), dimmed so the text on top reads; hidden at t1
  const dimBg = cover(1, 29);
  function bgAt(t0, t1, n, a, b) {
    const it = pic(n, a); set(it, t0, { o: 1 }); drift(it, t0, t1 - t0, b); set(it, t1 + 0.05, { o: 0 });
    set(dimBg, t0, { o: 0.62 }); set(dimBg, t1 + 0.05, { o: 0 }); curPic = null; return it;
  }
  const move = (it, t0, d, p) => to(it, t0, d, p, 'smooth');

  // ---------- one caption at a time: dark band, 6%+ of the frame height. Laptop: bottom. Phone: top when a card sits low, else bottom.
  const CAP = P(50, 86), OT = P(38, 58);
  let capCur = null;
  function say(t0, s, { c = TXT, top = false } = {}) {
    if (capCur) fadeOut(capCur, t0, 0.2);
    capCur = null;
    if (!s) return null;
    const html = `<div style="box-sizing:border-box;width:max-content;max-width:${Math.round(P(0.9, 0.94) * FW)}px;text-align:center;white-space:normal;background:rgba(8,14,26,.84);border-radius:${Math.round(CAP * 0.34)}px;padding:${Math.round(CAP * 0.2)}px ${Math.round(CAP * P(0.5, 0.3))}px ${Math.round(CAP * 0.24)}px;box-shadow:0 10px 34px rgba(0,0,0,.4);font:800 ${CAP}px/1.16 var(--ui);color:${c}">${s}</div>`;
    const pt = top && K.portrait;
    capCur = el(html, pt ? { u: 0, v: VH / 2 - 0.3, anchor: 't', z: 40 } : { u: 0, v: -VH / 2 + P(0.22, 0.3), anchor: 'b', z: 40 });
    fadeIn(capCur, t0 + 0.2, 0.3, { shift: [0, pt ? -0.08 : 0.08] });
    return capCur;
  }

  // ---------- big objects (one at a time)
  const CARD = P({ u: 3.85, v: 0.5, w: 5.4 }, { u: 0, v: -3.5, w: 7.3 });   // beside the person (laptop right), low on the phone
  const CEN = P({ u: 0, v: 0.45, w: 8.6 }, { u: 0, v: 1.0, w: 7.3 });        // centre of an empty frame
  // a sign-in page; props pw (typed), code (typed), red (shows "Copy")
  function signBig(title, pos = CARD, label = null) {
    const f = OT, pd = Math.round(f * 0.42);
    const fld = `border:3px solid #cfd6df;border-radius:${Math.round(f * 0.3)}px;padding:${Math.round(pd * 0.5)}px ${pd}px;font:${f}px/1.15 var(--ui)`;
    return el(`${label ? `<div style="font:800 ${f}px/1.2 var(--ui);color:${label[1]};text-align:center;margin:0 auto ${Math.round(f * 0.25)}px;width:max-content;background:rgba(8,14,26,.88);border-radius:${Math.round(f * 0.3)}px;padding:${Math.round(f * 0.1)}px ${Math.round(f * 0.4)}px">${label[0]}</div>` : ''}<div style="background:#fff;border-radius:${Math.round(f * 0.4)}px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.5);position:relative">
      <div style="background:#e8edf3;color:#1f2a37;padding:${Math.round(pd * 0.6)}px ${pd}px;font:700 ${f}px/1.15 var(--ui);white-space:nowrap">🔒 ${title}</div>
      <div style="padding:${pd}px;display:flex;flex-direction:column;gap:${Math.round(pd * 0.6)}px;color:#1f2a37">
        <div class="f2" style="${fld}"></div>
        <div class="f3" style="${fld};color:#6b7785"></div>
        <div style="background:#ff4500;color:#fff;border-radius:${Math.round(f * 0.3)}px;padding:${Math.round(pd * 0.5)}px;text-align:center;font:700 ${f}px/1.15 var(--ui)">Sign in</div></div>
      <span class="cp" style="position:absolute;right:${pd}px;top:${Math.round(f * 2.1)}px;transform:rotate(-10deg);border:${Math.round(f * 0.12)}px solid #dc2626;color:#dc2626;border-radius:${Math.round(f * 0.25)}px;padding:0 ${Math.round(f * 0.3)}px;font:800 ${Math.round(f * 1.2)}px/1.2 var(--ui);opacity:0;background:#fff">Copy</span></div>`,
      { u: pos.u, v: pos.v, w: pos.w, z: 31, props: { pw: 0, code: 0, red: 0 }, fn: (tt, st, n) => {
        const f2 = n.querySelector('.f2'), f3 = n.querySelector('.f3');
        f2.textContent = '●'.repeat(Math.round(8 * st.pw)) || 'password'; f2.style.color = st.pw > 0 ? '#1f2a37' : '#9aa5b4';
        if (K.rtl) f3.toggleAttribute('data-literal', st.code > 0);
        f3.textContent = st.code > 0 ? '482 913'.slice(0, Math.round(7 * st.code)) : 'short code';
        n.querySelector('.cp').style.opacity = st.red; } });
  }
  // a message to staff; prop x strikes it out
  const msgBig = () => el(`<div style="background:#fff;border-radius:${Math.round(OT * 0.4)}px;box-shadow:0 18px 50px rgba(0,0,0,.5);padding:${Math.round(OT * 0.5)}px ${Math.round(OT * 0.6)}px;white-space:normal;color:#1f2a37">
      <div style="font:700 ${OT}px/1.2 var(--ui);color:#6b7785;margin-bottom:${Math.round(OT * 0.3)}px">✉️ To all staff</div>
      <div class="mt" style="font:${Math.round(OT * 1.08)}px/1.25 var(--ui)">Please sign in here to check your account: <u style="color:#1d4ed8">link</u></div></div>`,
    { u: CARD.u, v: CARD.v, w: CARD.w, z: 31, props: { x: 0 }, fn: (tt, st, n) => {
      const m = n.querySelector('.mt'); m.style.opacity = 1 - 0.55 * st.x; m.style.textDecoration = st.x > 0.5 ? 'line-through' : 'none'; } });
  // a spoken line: one big dark bubble between the two heads (laptop) or above them (phone); never over a face
  const SAYB = P({ u: 0.15, v: -0.9, w: 5.2 }, { u: 0, v: 4.85, w: 7.4 });
  const speech = (who, s, c, pos = SAYB) => el(`<div style="box-sizing:border-box;background:rgba(8,14,26,.9);border:${Math.round(OT * 0.1)}px solid ${c};border-radius:${Math.round(OT * 0.45)}px;padding:${Math.round(OT * 0.35)}px ${Math.round(OT * 0.5)}px;white-space:normal;box-shadow:0 14px 40px rgba(0,0,0,.45)">
      <div style="font:800 ${OT}px/1.2 var(--ui);color:${c}">${who}</div><div style="font:700 ${OT}px/1.22 var(--ui);color:${TXT};margin-top:${Math.round(OT * 0.15)}px">${s}</div></div>`,
    { u: pos.u, v: pos.v, w: pos.w, z: 33 });
  // a centred card on the plain background: optional header, big icon, big text
  const bigCard = (head, icon, s, c = TXT, pos = CEN) => el(`<div style="box-sizing:border-box;background:rgba(20,34,58,.95);border:${Math.round(OT * 0.08)}px solid ${c};border-radius:${Math.round(OT * 0.5)}px;padding:${Math.round(OT * 0.6)}px ${Math.round(OT * 0.8)}px;white-space:normal;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.45)">
      ${head ? `<div style="font:800 ${OT}px/1.2 var(--ui);color:${MUTED};margin-bottom:${Math.round(OT * 0.3)}px">${head}</div>` : ''}${icon ? `<div style="font-size:${Math.round(OT * 2.6)}px;line-height:1.15">${icon}</div>` : ''}
      <div style="font:800 ${Math.round(OT * 1.25)}px/1.22 var(--ui);color:${c};margin-top:${Math.round(OT * 0.2)}px">${s}</div></div>`,
    { u: pos.u, v: pos.v, w: pos.w, z: pos.z || 31 });
  // one after another in the same place
  function oneByOne(items, times) {
    items.forEach((it, i) => { fadeIn(it, times[i], 0.35, { scale: 0.96 }); if (i) fadeOut(items[i - 1], times[i] - 0.05, 0.2); });
  }
  const titleCard = (big) => el(`<div class="col center" style="align-items:center;gap:${P(20, 26)}px;white-space:normal;width:${P(1200, 740)}px;text-align:center"><span class="hd" style="font-size:${OT}px;color:${GOLD}">A true story</span>` +
    `<div class="disp" style="font-size:${P(big ? 72 : 64, 96)}px;line-height:1.1">The Mistake That Was Reported</div><div style="width:${P(260, 300)}px;height:4px;background:${GOLD}"></div></div>`, { u: 0, v: 0, z: 34 });

  // =====================================================================  1. ONE MISTAKE  (sc02: the employee types into a sign-in page)
  const s02a = cut(0, pic('02', P({ zm: 1.22, fx: 0.62, fy: 0.6 }, { zm: 1, fx: 0.48, fy: 0.6 })));
  drift(s02a, 0, S('place1'), P({ zm: 1.34, fx: 0.62, fy: 0.6 }, { zm: 1.1, fx: 0.5, fy: 0.6 }));
  const p0 = signBig('staff sign-in');
  W(S('open1') - 0.2); t = go(0.5); fadeIn(p0, t, 0.5, { scale: 0.94 }); to(p0, t + 0.4, Math.max(1, dur('open1') - 0.6), { pw: 1 }, 'linear');
  say(S('open1') - 0.1, P('One password, typed into a fake page', 'A password typed into a fake page'), { c: RED, top: true });
  say(S('open2') - 0.1, P('Then the employee told the company, soon after', 'Then they told the company'), { c: GREEN, top: true });
  say(S('open3') - 0.1, 'Reddit · February 2023', { c: GOLD, top: true });
  const dimO = cover(1, 32), tc = titleCard(true);
  W(S('open4') - 0.3); t = go(0.4); fadeOut(p0, t, 0.4); say(t, null); to(dimO, t, 0.5, { o: 0.82 });
  fadeIn(tc, go(1.2), 0.9, { shift: [0, -0.1] });

  // =====================================================================  2. A SUNDAY EVENING (sc01: alone at the laptop; the real sign-in page)
  W(S('place1') - 0.5); t = go(0.5); fadeOut(tc, t, 0.4); fadeOut(dimO, t, 0.5);
  const s01 = scene(t, pic('01', P({ zm: 1.35, fx: 0.5, fy: 0.6 }, { zm: 1.05, fx: 0.5, fy: 0.6 })));
  drift(s01, S('place1'), dur('place1') + 0.4, P({ zm: 1.5, fx: 0.5, fy: 0.6 }, { zm: 1.12, fx: 0.5, fy: 0.6 }));
  say(S('place1') - 0.1, P('Sunday 5 February 2023 · late evening', 'Sunday 5 Feb 2023, late'), { c: GOLD, top: true });
  const real = signBig("Reddit's staff sign-in");
  W(S('place2') - 0.1); t = go(0.6);
  move(s01, t, 1.0, P({ zm: 1.6, fx: 0.6, fy: 0.6 }, { zm: 1.15, fx: 0.5, fy: 0.6 }));
  drift(s01, t + 1.0, E('mail4') - t - 1.0, P({ zm: 1.72, fx: 0.6, fy: 0.6 }, { zm: 1.25, fx: 0.5, fy: 0.6 }));
  fadeIn(real, t + 0.3, 0.5, { scale: 0.94 });
  say(S('place2'), P('One sign-in page opens the inside network: the intranet', 'One page opens the intranet'), { top: true });
  W(S('place3') + 0.1); t = go(1.6); to(real, t, 0.8, { pw: 1 }, 'linear'); to(real, t + 0.8, 0.8, { code: 1 }, 'linear');
  say(S('place3') - 0.1, P('Password, then a short code: the second check', 'Password, then a short code'), { top: true });

  // =====================================================================  3. THE MESSAGES (a copy of the page)
  W(S('mail1') - 0.2); t = go(0.5); fadeOut(real, t, 0.3);
  say(S('mail1') - 0.1, P('That evening: a clever phishing attack', 'A clever phishing attack'), { c: RED, top: true });
  const msg = msgBig();
  W(S('mail1') + 0.4); fadeIn(msg, go(0.5), 0.5, { shift: [0, 0.12] });
  say(S('mail2') - 0.1, P('Phishing: a trick to get your secrets, like passwords and codes', 'Phishing: a trick to get your secrets'), { c: RED, top: true });
  say(S('mail3') - 0.1, P('Believable messages led to a website', 'Believable messages'), { top: true });
  const fake = signBig('staff sign-in');
  W(S('mail4') - 0.1); t = go(0.7); fadeOut(msg, t, 0.3); fadeIn(fake, t + 0.2, 0.5, { scale: 0.94 });
  to(fake, S('mail4') + dur('mail4') * 0.6, 0.4, { red: 1 });
  say(S('mail4') - 0.1, P("It looked like Reddit's own page. It was a copy.", "A copy of Reddit's page"), { c: RED, top: true });
  // sc02: the same employee types into the copy
  const s02 = scene(S('mail5') - 0.4, pic('02', P({ zm: 1.22, fx: 0.62, fy: 0.6 }, { zm: 1, fx: 0.48, fy: 0.6 })));
  drift(s02, S('mail5') - 0.4, E('turn') - S('mail5') + 3, P({ zm: 1.32, fx: 0.62, fy: 0.6 }, { zm: 1.1, fx: 0.5, fy: 0.6 }));
  say(S('mail5') - 0.1, P('One employee typed in their details', 'They typed in their details'), { c: RED, top: true });
  W(S('mail5') + 0.1); t = go(Math.max(1.2, dur('mail5') - 0.2)); to(fake, t, (X.at() - t) * 0.5, { pw: 1 }, 'linear'); to(fake, t + (X.at() - t) * 0.5, (X.at() - t) * 0.5, { code: 1 }, 'linear');

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.4, 0.5), cls: 'disp', z: 50, style: `font-size:${P(66, 84)}px;white-space:normal;width:${P(1100, 740)}px;text-align:center;line-height:1.1` });
  const qs = el('Stop', { u: 0, v: P(1.6, 2.0), cls: 'chip f-red hd', z: 50, style: `font-size:${P(40, 64)}px;border-radius:10px` });
  const feel = el(`<i class="em" style="font-size:${P(42, 64)}px;color:#eef2f7;white-space:nowrap">Something feels wrong.</i>`, { u: 0, v: P(-0.6, -0.8), z: 50 });
  const C0 = 2 * Math.PI * 38, RS = P(110, 150);
  const ring = el(`<svg width="${RS}" height="${RS}" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-1.9, -2.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); say(t, null); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.45); fadeIn(feel, go(0.5), 0.5);
  W(S('turn') + dur('turn') * 0.7); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. THE REPORT  (sc03: the employee tells security, who takes notes)
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, feel, ring, fake].forEach(x => fadeOut(x, t, 0.45));
  say(S('act1') - 0.1, 'Here is what really happened', { c: GOLD });
  const s03 = scene(S('act2') - 0.4, pic('03', P({ zm: 1.3, fx: 0.53, fy: 0.6 }, { zm: 1.06, fx: 0.36, fy: 0.3 })));
  drift(s03, S('act2') - 0.4, E('act5') - S('act2') + 0.8, P({ zm: 1.45, fx: 0.53, fy: 0.6 }, { zm: 1.08, fx: 0.37, fy: 0.3 }));
  const b1 = speech('Employee', 'I typed my password into a fake page. Sorry!', GOLD);
  const b2 = speech('Security team', 'Thank you for telling us so fast.', MINT);
  fadeIn(b1, S('act2') + 0.2, 0.4, { scale: 0.96 });
  say(S('act2') - 0.1, 'The employee told the security team', { c: GREEN });
  say(S('act3') - 0.1, '✓ Reported soon after being tricked', { c: GREEN });
  if (K.portrait) move(s03, S('act4') - 0.6, 1.0, { fx: 0.71 });
  fadeOut(b1, S('act4') - 0.2, 0.2); fadeIn(b2, S('act4') + 0.1, 0.4, { scale: 0.96 });
  say(S('act4') - 0.1, 'The security team answered quickly');
  say(S('act5') - 0.1, "They removed the intruder's access", { c: GREEN });
  say(S('act5') + dur('act5') * 0.55, 'Then: find out what happened');

  // =====================================================================  6. WHAT WAS REACHED (one item at a time)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([s03, b1, b2], t); curPic = null;
  bgAt(t, S('end1') - 0.3, '01', P({ zm: 1.8, fx: 0.78, fy: 0.3 }, { zm: 1.3, fx: 0.78, fy: 0.3 }), P({ zm: 1.95, fx: 0.8, fy: 0.32 }, { zm: 1.4, fx: 0.8, fy: 0.32 }));
  say(t, 'But the attacker had already got in.', { c: RED });
  const REACH = 'What the attacker reached';
  const ROWS = [[S('rev2') + 0.3, '📄', 'Some inside documents', RED], [S('rev2') + dur('rev2') * 0.6, '💻', 'Some computer code', RED],
    [S('rev4') + 0.3, '📊', 'Some inside work screens and business tools', RED], [S('rev5') + 0.3, '📇', 'Contact details: company contacts, hundreds of past and present staff', RED],
    [S('rev6') + 0.3, '📢', 'Some information about advertisers', RED], [S('rev7') + 0.3, '✅', 'No sign that users’ passwords or accounts were reached', GREEN]];
  const rows = ROWS.map(([, ic, s, c]) => bigCard(REACH, ic, s, c));
  oneByOne(rows, ROWS.map(r => r[0]));
  say(S('rev3') - 0.1, 'Code: the instructions that make a website work', { c: GOLD });
  say(S('rev4') - 0.1, null);
  say(S('rev8') - 0.1, P('Not perfect: some inside files were still reached', 'Not perfect: files were reached'), { c: GOLD });

  // =====================================================================  7. HOW IT ENDED
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt(rows, t); say(t, null);
  bgAt(t, S('trick1') - 0.3, '03', P({ zm: 2.0, fx: 0.6, fy: 0.75 }, { zm: 1.8, fx: 0.62, fy: 0.78 }), P({ zm: 2.15, fx: 0.58, fy: 0.75 }, { zm: 1.9, fx: 0.6, fy: 0.78 }));
  const post = el(`<div style="background:#fff;border-radius:${Math.round(OT * 0.4)}px;box-shadow:0 18px 50px rgba(0,0,0,.5);overflow:hidden;white-space:normal;color:#1f2a37">
      <div style="background:#e8edf3;padding:${Math.round(OT * 0.3)}px ${Math.round(OT * 0.5)}px;font:700 ${OT}px/1.2 var(--ui)">9 February 2023 · a post to everyone</div>
      <div style="padding:${Math.round(OT * 0.5)}px;display:flex;flex-direction:column;gap:${Math.round(OT * 0.3)}px"><span style="font:700 ${OT}px/1.2 var(--ui);color:#6b7785">From Reddit's top technology boss</span>
      <b style="font:800 ${Math.round(OT * 1.3)}px/1.2 var(--disp)">We had a security incident. Here is what we know.</b></div></div>`,
    { u: CEN.u, v: CEN.v, w: CEN.w, z: 31 });
  fadeIn(post, t + 0.3, 0.6, { shift: [0, 0.15] });
  say(S('end1') + 0.2, 'Four days later', { c: GOLD });
  const EQ = P({ u: 0, v: 0.45, w: 8.0 }, { u: 0, v: 0.3, w: 7.3 });
  const qA = speech('Someone online', 'Was anyone fired?', MUTED, EQ), qB = speech('The technology boss', "He saw it as paying for one employee's safety lessons.", GOLD, EQ);
  fadeOut(post, S('end2') - 0.1, 0.3); say(S('end2') - 0.1, null);
  oneByOne([qA, qB], [S('end2') + 0.25, S('end2') + dur('end2') * 0.42]);
  say(S('end3') - 0.1, 'One report: the employee was not fired', { c: GREEN });

  // =====================================================================  8. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([qA, qB], t); say(t, null);
  bgAt(t, S('back1') - 0.3, '02', P({ zm: 2.2, fx: 0.62, fy: 0.82 }, { zm: 1.8, fx: 0.6, fy: 0.82 }), P({ zm: 2.4, fx: 0.63, fy: 0.84 }, { zm: 1.95, fx: 0.6, fy: 0.84 }));
  const trickQ = bigCard(null, '🎣', 'So what was the trick?', GOLD);
  set(trickQ, t, { o: 1 });
  const r2 = signBig('staff sign-in', P({ u: -3.5, v: 0.45, w: 5.6 }, { u: 0, v: 0.5, w: 7.3 }), ['the real page', GREEN]);
  const f2 = signBig('staff sign-in', P({ u: 3.5, v: 0.45, w: 5.6 }, { u: 0, v: 0.5, w: 7.3 }), ['the copy', RED]);
  const eq = el(`<span class="disp" style="font-size:${P(64, 90)}px">=</span>`, { u: 0, v: 0.45, z: 32 });
  W(S('trick2') + 0.1); t = go(0.9); fadeOut(trickQ, t - 0.3, 0.3);
  say(S('trick2') - 0.1, 'The attackers copied a page the staff already trust');
  if (K.portrait) oneByOne([r2, f2], [t, S('trick2') + dur('trick2') * 0.5]);
  else { fadeIn(r2, t, 0.5); fadeIn(f2, t + 0.3, 0.5); fadeIn(eq, t + 0.6, 0.3); }
  say(S('trick3') - 0.1, 'A fake page can look exactly right.', { c: GOLD });
  const dimT = cover(1, 38);
  const weak = bigCard('The technology boss', null, '“People are often the weakest part of the security chain.”', TXT, { ...CEN, v: 0.3, z: 40 });
  const told2 = bigCard(null, '✅', 'But the employee reported it, themselves.', GREEN, { ...CEN, v: 0.3, z: 41 });
  W(S('trick4')); t = go(0.6); to(dimT, t, 0.5, { o: 0.85 }); say(t, null); fadeIn(weak, t + 0.2, 0.5, { scale: 0.94 });
  fadeOut(weak, S('trick5') - 0.15, 0.2); fadeIn(told2, S('trick5') + 0.1, 0.4, { scale: 0.94 });

  // =====================================================================  9. IMAGINE  (sc01 again, then sc04: they ask the security team first)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([r2, f2, eq, weak, told2, dimT], t);
  const s01b = cut(t, pic('01', P({ zm: 1.6, fx: 0.6, fy: 0.6 }, { zm: 1.15, fx: 0.5, fy: 0.6 })));
  drift(s01b, t, S('back3') - t, P({ zm: 1.72, fx: 0.6, fy: 0.6 }, { zm: 1.25, fx: 0.5, fy: 0.6 }));
  say(t, P('Imagine: back to that Sunday evening', 'Imagine: that Sunday evening'), { c: MINT, top: true });
  const msg2 = msgBig();
  fadeIn(msg2, t + 0.4, 0.5, { shift: [0, 0.12] });
  W(S('back2') + dur('back2') * 0.45); t = go(0.5); to(msg2, t, 0.4, { x: 1 });
  say(S('back2') - 0.1, P('Imagine: they stop before typing anything', 'Imagine: they stop first'), { c: GOLD, top: true });
  const s04 = scene(S('back3') - 0.4, pic('04', P({ zm: 1.35, fx: 0.53, fy: 0.62 }, { zm: 1.06, fx: 0.38, fy: 0.3 })));
  drift(s04, S('back3') - 0.4, E('back5') - S('back3') + 1, P({ zm: 1.48, fx: 0.53, fy: 0.62 }, { zm: 1.08, fx: 0.38, fy: 0.3 }));
  fadeOut(msg2, S('back3') - 0.4, 0.3);
  say(S('back3') - 0.1, 'Imagine: they ask the security team first', { c: MINT });
  const a1 = speech('Employee', 'Did you send this message?', GOLD), a2 = speech('Security team', 'No. Do not use the link. Send it to us.', MINT);
  if (K.portrait) move(s04, S('back5') - 0.6, 1.0, { fx: 0.72 });
  oneByOne([a1, a2], [S('back4') - 0.1, S('back5') + 0.05]);

  // =====================================================================  10. THE IDEA BEHIND IT  (one item at a time)
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([s04, a1, a2], t); curPic = null; say(t, null);
  // concept part: the lesson's pictures behind, new crops with no faces under the text
  bgAt(t, S('idea6') - 0.46, '02', P({ zm: 2.2, fx: 0.58, fy: 0.85 }, { zm: 1.8, fx: 0.55, fy: 0.85 }), P({ zm: 2.4, fx: 0.6, fy: 0.85 }, { zm: 1.95, fx: 0.57, fy: 0.85 }));
  bgAt(S('idea6') - 0.4, S('idea10') - 0.06, '03', P({ zm: 2.0, fx: 0.5, fy: 0.75 }, { zm: 1.8, fx: 0.6, fy: 0.78 }), P({ zm: 2.2, fx: 0.52, fy: 0.76 }, { zm: 1.95, fx: 0.6, fy: 0.8 }));
  bgAt(S('idea10'), S('idea11') - 0.06, '01', P({ zm: 2.5, fx: 0.15, fy: 0.4 }, { zm: 1.8, fx: 0.15, fy: 0.4 }), P({ zm: 2.7, fx: 0.16, fy: 0.42 }, { zm: 1.95, fx: 0.16, fy: 0.42 }));
  bgAt(S('idea11'), S('close1') - 0.3, '04', P({ zm: 2.6, fx: 0.52, fy: 0.7 }, { zm: 2.2, fx: 0.52, fy: 0.72 }), P({ zm: 2.8, fx: 0.52, fy: 0.72 }, { zm: 2.35, fx: 0.52, fy: 0.74 }));
  const kick2 = el(`<span class="hd" style="font-size:${OT}px;color:${GOLD}">The idea behind it</span>`, { u: 0, v: VH / 2 - P(0.45, 0.6), anchor: 't', z: 30 });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 18)}px"><div class="disp" style="font-size:${P(60, 84)}px;white-space:normal;width:${P(1100, 740)}px;text-align:center;line-height:1.1">Real-time phishing</div>` +
    `<div class="disp" style="font-size:${P(38, 58)}px;color:${GOLD};white-space:normal;width:${P(1100, 740)}px;text-align:center;line-height:1.15">the password and the code, stolen together</div></div>`, { u: 0, v: P(1.9, 3.4), z: 30 });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  // the relay: you -> fake page -> attacker -> real site (a row on the laptop, a column on the phone)
  const EM = P(64, 76);
  const node = (ic, s, c) => `<div class="col center" style="align-items:center;gap:4px"><span style="font-size:${EM}px;line-height:1.1">${ic}</span><span style="font:800 ${OT}px/1.15 var(--ui);color:${c};white-space:nowrap">${s}</span></div>`;
  const arr = `<span style="font-size:${P(44, 50)}px;line-height:1;color:${GOLD}">${K.portrait ? '↓' : K.rtl ? '←' : '→'}</span>`;
  const relay = el(`<div style="display:flex;flex-direction:${P('row', 'column')};align-items:center;gap:${P(22, 8)}px">${node('🧑‍💼', 'You', TXT)}${arr}${node('📄', 'Fake page', RED)}${arr}${node('🕵️', 'Attacker', RED)}${arr}${node('🏢', 'Real site', GREEN)}</div>`,
    { u: 0, v: P(-0.4, 1.3), z: 31 });
  const timer = el('', { u: 0, v: P(-2.2, -3.4), z: 31, props: { k: 0 }, fn: (tt, st, n) => {
    const left = Math.max(0, Math.ceil(30 - 30 * st.k)); n.innerHTML = `<span style="font:800 ${OT}px/1.2 var(--ui);white-space:nowrap;color:${TXT}">🔢 <b class="num" style="color:${left ? GOLD : MUTED}" data-literal>482 913</b> · ${P('still valid for ', '')}<b class="num" style="color:${GOLD}">${left}s</b></span>`; } });
  W(S('idea3') + 0.1); t = go(0.6); if (K.portrait) fadeOut(name, t - 0.3, 0.3);
  fadeIn(relay, t, 0.5, { scale: 0.9 }); fadeIn(timer, t + 0.5, 0.4); to(timer, t + 0.5, dur('idea3') + dur('idea4'), { k: 1 }, 'linear');
  say(S('idea3') + 0.2, P('The code still works for a few seconds', 'The code still works'), { c: GOLD });
  say(S('idea4') - 0.1, P('Codes by text or by an app can be stolen this way', 'Text or app codes too'));
  const key = bigCard('CISA · 2022', '🔑', 'Checks that resist phishing, like security keys: they only work on the real site.', GOLD, P({ u: 0, v: 0.3, w: 9.6 }, { u: 0, v: 0.6, w: 7.3 }));
  W(S('idea5')); t = go(0.5); [relay, timer, name].forEach(x => fadeOut(x, t, 0.4)); say(t, null); fadeIn(key, t + 0.3, 0.5, { scale: 0.94 });
  // the people half
  const people = el(`<div class="col center" style="align-items:center;gap:${P(18, 26)}px;white-space:normal;width:${P(1100, 740)}px;text-align:center"><span style="font:800 ${OT}px/1.2 var(--ui);color:${MUTED}">The other half: people</span>` +
    `<span class="disp p1" style="font-size:${P(50, 72)}px;line-height:1.15">Anyone can be tricked once.</span><span class="disp p2" style="font-size:${P(50, 72)}px;line-height:1.15;color:${GOLD}">What matters is what happens next.</span></div>`,
    { u: 0, v: P(0.5, 0.6), z: 31, props: { a: 0, b: 0 }, fn: (tt, st, n) => { n.querySelector('.p1').style.opacity = st.a; n.querySelector('.p2').style.opacity = st.b; } });
  W(S('idea6')); t = go(0.5); fadeOut(key, t, 0.4); set(people, t + 0.3, { o: 1 });
  to(people, S('idea7'), 0.4, { a: 1 }); to(people, S('idea7') + dur('idea7') * 0.45, 0.4, { b: 1 });
  say(S('idea8') - 0.1, '⏱️ Reported sooner: the attacker reaches less', { c: GREEN });
  say(S('idea9') - 0.1, '🤝 Good companies do not punish fast reports', { c: GREEN });
  // the warning signs, one at a time
  const SIGNS = [['🔗', 'A sign-in link in a message'], ['🔤', 'An address that is almost right'], ['🤔', 'A feeling that something was off']];
  const signCards = SIGNS.map(([ic, s]) => bigCard('Warning sign', ic, s, RED));
  W(S('idea10')); t = go(0.5); fadeOut(people, t, 0.4); say(t, null);
  oneByOne(signCards, [t + 0.2, S('idea10') + dur('idea10') * 0.42, S('idea10') + dur('idea10') * 0.7]);
  // the defence, one at a time
  const defs = [bigCard('The defence', '🌐', 'Open sign-in pages yourself, never from a link in a message', GREEN),
    bigCard('Already typed something?', '📣', 'Tell security at once. No shame. Just speed.', GREEN)];
  fadeOut(signCards[2], S('idea11') - 0.1, 0.2);
  oneByOne(defs, [S('idea11') + 0.1, S('idea12') + 0.1]);

  // =====================================================================  11. REMEMBER  (sc03 again: telling the security team)
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, ...defs], t);
  const s03b = cut(t, pic('03', P({ zm: 1.3, fx: 0.53, fy: 0.6 }, { zm: 1.06, fx: 0.36, fy: 0.3 })));
  drift(s03b, t, E('close3') - t + 2, P({ zm: 1.45, fx: 0.53, fy: 0.6 }, { zm: 1.08, fx: 0.37, fy: 0.3 }));
  if (K.portrait) move(s03b, S('close3') - 0.4, 1.4, { fx: 0.71 });
  say(t, 'So remember this story', { c: GOLD });
  say(S('close2') - 0.1, P('Typed something and it feels wrong? Tell the security team right away.', 'Feels wrong? Tell security right away.'));
  const dc3 = dur('close3');
  [['Stop.', RED], ['Check another way.', GOLD], ['Tell someone.', GREEN]].forEach(([s, c], j) => say(S('close3') + dc3 * j / 3 - 0.15, s, { c }));
  const dimE = cover(1, 32), endc = titleCard(false);
  W(E('close3') + 0.4); t = go(0.4); say(t, null); to(dimE, t, 0.6, { o: 0.85 });
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
