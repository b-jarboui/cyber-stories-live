// lastpass-2024 "The Boss's Voice". Form: the one who said no + the call (mostly a phone screen). No map: the source names no place.
// Facts: lessons/lastpass-2024/facts.md (LastPass blog, 10 April 2024). Not shown: the words of the voice, time, place, gender.
import { kit } from '../kit.js';

export default function (K) {
  const { S, E, dur, P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cam, cover, dip, art } = K;
  const X = kit(K), { W, go, check, cross, svgPhone, svgBld } = X;
  const hideAt = (list, t) => list.forEach(x => set(x, t, { o: 0 }));
  let t;
  cam(0, 0, [0, 20], 360);
  const back = cover(1, 2); set(back, 0, { o: 1 });              // no map in this film

  // ---------- the phone (HTML), with layers switched by props
  const PH = P(6.4, 7.0), PW = PH * 0.49;
  const wave = (n, c, cls) => `<div class="wv ${cls}" style="display:flex;gap:5px;align-items:center;height:70px">${Array.from({ length: n }, (_, i) => `<i style="display:block;width:7px;border-radius:4px;background:${c};height:${12 + 40 * Math.abs(Math.sin(i * 1.7))}px"></i>`).join('')}</div>`;
  const notes = [
    ['📞', 'Missed call', 'Chief executive'], ['💬', 'New message', 'Chief executive'], ['📞', 'Missed call', 'Chief executive'],
    ['🎙️', 'Voicemail', 'Chief executive'], ['💬', 'New message', 'Chief executive'], ['📞', 'Missed call', 'Chief executive']];
  const phone = el(`<div class="ph" style="width:${PW * 100}px;height:${PH * 100}px">
    <div class="ph-scr">
      <div class="ly ly-lock"><div class="clk">9:41</div><div class="day">Tuesday, April</div><div class="nl"></div></div>
      <div class="ly ly-call"><div class="app">Chat app · voice call</div><div class="av">CEO</div><div class="nm">Chief executive</div><div class="sub">calling…</div>${wave(14, '#e8f1ff', 'w1')}
        <div class="btns"><span class="b no">✕</span><span class="b yes">✆</span></div></div>
      <div class="ly ly-chat"><div class="app">Company chat · Security team</div><div class="msgs"></div></div>
    </div></div>`,
    { u: P(-3.4, 0), v: P(-0.1, 2.0), z: 30, cls: 'phone', props: { lock: 0, call: 0, chat: 0, n: 0, copy: 0, ring: 0, m: 0, decl: 0 } });
  {
    const q = s => phone.node.querySelector(s);
    const L = { lock: q('.ly-lock'), call: q('.ly-call'), chat: q('.ly-chat') }, nl = q('.nl'), msgs = q('.msgs');
    const av = q('.av'), nm = q('.nm'), sub = q('.sub'), bars = [...q('.w1').children], no = q('.no');
    let lastN = -1, lastM = -1, lastCopy;
    const MSG = [['me', 'Hello. I got calls and a voicemail from someone who says they are the chief executive, on a chat app. It felt strange. I did not answer.'], ['them', 'Thank you for telling us. You did the right thing.']];
    phone.fn = (tt, st) => {
      for (const k in L) L[k].style.opacity = st[k];
      const n = Math.floor(st.n + 1e-6);
      if (n !== lastN) { lastN = n; nl.innerHTML = notes.slice(0, n).reverse().map(([i, a, b], j) => `<div class="nt${j === 0 ? ' new' : ''}"><span class="ic">${i}</span><div><b>${a}</b><br><span>${b}</span></div></div>`).join(''); }
      const m = Math.floor(st.m + 1e-6);
      if (m !== lastM) { lastM = m; msgs.innerHTML = MSG.slice(0, m).map(([w, s]) => `<div class="bb ${w}">${s}</div>`).join(''); }
      bars.forEach((b, i) => { b.style.transform = `scaleY(${st.ring > 0 ? 0.35 + 0.65 * Math.abs(Math.sin(tt * 9 + i * 1.3)) : 0.3})`; b.style.background = st.copy > 0.5 ? COL.red : '#e8f1ff'; });
      if (lastCopy !== (st.copy > 0.5)) {
        lastCopy = st.copy > 0.5;
        av.style.background = st.copy > 0.5 ? '#3a4658' : '#2d6cdf'; av.textContent = st.copy > 0.5 ? '?' : 'CEO';
        nm.textContent = st.copy > 0.5 ? 'Not the chief executive' : 'Chief executive';
        sub.textContent = st.copy > 0.5 ? 'a voice copied by a computer' : 'calling…';
      }
      no.style.transform = `scale(${1 + 0.35 * st.decl})`; no.style.boxShadow = st.decl > 0.01 ? `0 0 0 ${10 * st.decl}px rgba(248,113,113,.35)` : 'none';
    };
  }
  const SIDE = P([3.2, 0.1], [0, -2.9]), SW = P(6.6, 7.4);
  const side = (html, dv = 0, o = {}) => el(`<div class="col${P('', ' center')}" style="gap:12px;white-space:normal;width:${SW * 100}px;${P('', 'align-items:center')}">${html}</div>`, { u: SIDE[0], v: SIDE[1] + dv, z: 31, cls: 'phone-comment', ...o });
  const line = (s, c = COL.ink, size = P(36, 34), it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 400 : 700};${it ? 'font-style:italic;' : ''}font-size:${size}px;color:${c};line-height:1.2">${s}</div>`;
  const chipH = (s, cls, size = P(16, 22)) => `<span class="chip small ${cls} hd" style="font-size:${size}px;display:inline-block;width:fit-content;${K.portrait ? 'align-self:center' : ''}">${s}</span>`;

  // =====================================================================  1. THE VOICE
  W(S('open1') - 0.3); t = go(0.6); fadeIn(phone, t, 0.6, { scale: 0.9 }); to(phone, t, 0.3, { call: 1, ring: 1 });
  const s1 = side(line("The boss's voice?"));
  W(S('open1') + 0.4); fadeIn(s1, go(0.5), 0.5, { shift: [0, 0.12] });
  const s1b = side(line('A copy, made by a computer.', COL.red, P(30, 28)), P(-1.0, -0.9));
  W(S('open2') + 0.2); t = go(0.8); to(phone, t, 0.6, { copy: 1 }); fadeIn(s1b, t + 0.3, 0.5, { shift: [0, 0.12] });
  const s1c = side(`<span class="lbl ui" style="font-size:${P(22, 24)}px;color:${COL.green}">${check(COL.green, 26)}No harm done: one employee did not play along.</span>`, P(-2.2, -2.0));
  W(S('open3') + 0.5); fadeIn(s1c, go(0.5), 0.5, { shift: [0, 0.12] });
  const tc = el(`<div class="col center" style="align-items:center;gap:18px"><span class="chip small f-gold hd" style="font-size:15px">A true story</span>` +
    `<div class="disp" style="font-size:${P(54, 40)}px">The Boss's Voice</div><div style="width:250px;height:3px;background:${COL.gold}"></div></div>`, { u: 0, v: 0, z: 32 });
  W(S('open4') - 0.4); t = go(0.4); [phone, s1, s1b, s1c].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(tc, go(1.4), 1.0, { shift: [0, -0.1] });

  // =====================================================================  2. THE COMPANY
  const desk = X.scenePic('scenes/invoice.png', { z: 5 });
  const date = X.hud(`<div class="col"><span class="hd" style="font-size:${P(15, 13)}px;color:${COL.gold}">April 2024</span><span class="hd" style="font-size:${P(22, 18)}px">LastPass</span></div>`);
  const what = el(`<div class="col center" style="align-items:center;gap:10px;white-space:normal;width:${P(760, 700)}px">${svgBld(COL.teal).replace('width="22" height="20"', 'width="74" height="66"')}` +
    `<span class="disp" style="font-size:${P(34, 34)}px">A cyber security company</span><i class="em" style="font-size:${P(22, 24)}px;color:#eef2f7">It keeps computers and information safe.</i></div>`, { u: 0, v: P(-0.2, -0.3), cls: 'chip', z: 31 });
  W(S('place1') - 0.6); t = go(0.5); fadeOut(tc, t, 0.4); fadeIn(desk, t, 0.8, { scale: 1.08 }); fadeIn(date, t + 0.3, 0.5, { shift: [0.2, 0] });
  W(S('place2') + 0.3); fadeIn(what, go(0.6), 0.6, { scale: 0.9 });

  // =====================================================================  3. THE CALLS (the phone fills with them)
  const dimD = cover(1, 20);
  W(S('call1') - 0.3); t = go(0.6); fadeOut(what, t, 0.4); to(dimD, t, 0.6, { o: 0.55 });
  set(phone, t, { call: 0, copy: 0, ring: 0, lock: 1, n: 0 }); fadeIn(phone, t, 0.6, { shift: [0, -0.3] });
  const nOf = [[S('call1') + 0.4, 1], [S('call1') + dur('call1') * 0.35, 2], [S('call1') + dur('call1') * 0.55, 3], [S('call1') + dur('call1') * 0.8, 4]];
  nOf.forEach(([tt, n]) => to(phone, tt, 0.05, { n }));
  const lab2 = side(chipH('On a chat app', 's-ice') + line('Calls. Texts. A voicemail.', COL.ink, P(30, 28)));
  W(S('call2') + 0.1); fadeIn(lab2, go(0.5), 0.5, { shift: [0, 0.12] }); to(phone, X.now, 0.05, { n: 5 });
  const lab3 = side(line('From the chief executive?', COL.ink, P(32, 30)) + `<i class="em" style="font-size:${P(20, 22)}px;color:#eef2f7">the head of the whole company</i>`, P(-1.7, -1.6));
  W(S('call3') + 0.2); fadeIn(lab3, go(0.5), 0.5, { shift: [0, 0.12] }); to(phone, X.now, 0.05, { n: 6 });
  const unk = el(`<div class="col center" style="align-items:center;gap:10px"><span style="font-size:${P(56, 60)}px">🎙️ ?</span><span class="ui" style="font-size:${P(20, 22)}px;white-space:normal;width:${P(420, 560)}px;text-align:center">What the voice said was not published. We will not guess.</span></div>`,
    { u: SIDE[0], v: SIDE[1], cls: 'chip s-ice', z: 31 });
  W(S('call4')); t = go(0.5); [lab2, lab3].forEach(x => fadeOut(x, t, 0.4)); fadeIn(unk, t + 0.2, 0.5, { scale: 0.9 });
  const sign1 = el(`<span class="lbl ui" style="font-size:${P(21, 24)}px">⚠️ Not how the company talks to its staff</span>`, { u: SIDE[0], v: SIDE[1] + P(0.7, 0.8), cls: 'chip s-red phone-warning', z: 31 });
  const sign2 = el(`<span class="lbl ui" style="font-size:${P(21, 24)}px">⏱️ Hurry! Hurry!</span>`, { u: SIDE[0], v: SIDE[1] - P(0.6, 0.6), cls: 'chip s-red phone-warning', z: 31 });
  W(S('call5') - 0.2); fadeOut(unk, go(0.4), 0.4);
  W(S('call5') + dur('call5') * 0.3); fadeIn(sign1, go(0.4), 0.4, { scale: 1.3 });
  W(S('call5') + dur('call5') * 0.72); fadeIn(sign2, go(0.4), 0.4, { scale: 1.3 });

  // =====================================================================  4. YOUR TURN
  const shade = cover(1, 45);
  const qt = el('What would you do?', { u: 0, v: P(0.5, 0.6), cls: 'disp', z: 50, style: `font-size:${P(47, 34)}px` });
  const qs = el('Stop', { u: 0, v: P(1.45, 1.4), cls: 'chip f-red hd', z: 50, style: `font-size:${P(19, 18)}px;border-radius:8px` });
  const C0 = 2 * Math.PI * 38;
  const ring = el(`<svg width="92" height="92" viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" fill="none" stroke="${COL.gold}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C0}" stroke-dashoffset="${C0}" transform="rotate(-90 46 46)"/></svg>`,
    { u: 0, v: P(-0.65, -0.4), z: 50, props: { p: 0 }, fn: (tt, st, n) => { n.querySelector('circle').setAttribute('stroke-dashoffset', C0 * (1 - st.p)); } });
  W(S('turn')); t = go(0.5); to(shade, t, 0.5, { o: 0.86 }); fadeIn(qs, t + 0.3, 0.3, { scale: 1.6 });
  W(S('turn') + dur('turn') * 0.55); fadeIn(qt, go(0.9), 0.9, { shift: [0, -0.1] });
  W(E('turn') + 0.2); t = go(2.9); set(ring, t, { o: 1 }); to(ring, t, 2.9, { p: 1 }, 'linear');

  // =====================================================================  5. WHAT THE EMPLOYEE DID
  W(S('act1') - 0.5); t = go(0.45); [shade, qt, qs, ring, sign1, sign2].forEach(x => fadeOut(x, t, 0.45));
  const ign = side(line('Ignored.', COL.ink, P(46, 42)) + `<i class="em" style="font-size:${P(20, 22)}px;color:#eef2f7">No answer. No reply.</i>`);
  W(S('act1') + dur('act1') * 0.55); t = go(0.6); to(phone, t, 0.5, { lock: 0, call: 1, ring: 0 }); to(phone, t + 0.3, 0.4, { decl: 1 }); fadeIn(ign, t, 0.5, { shift: [0, 0.12] });
  to(phone, t + 1.0, 0.3, { decl: 0, call: 0 });
  const rep = side(line('Told the security team.', COL.green, P(34, 32)), P(-1.4, -1.3));
  W(S('act2') + 0.2); t = go(0.6); to(phone, t, 0.4, { chat: 1 }); to(phone, t + 0.4, 0.05, { m: 1 }); fadeIn(rep, t + 0.3, 0.5, { shift: [0, 0.12] });
  to(phone, S('act2') + dur('act2') * 0.75, 0.05, { m: 2 });
  const noh = el(`<div class="col center" style="align-items:center;gap:8px">${check(COL.green, 90)}<span class="disp" style="font-size:${P(40, 38)}px;color:${COL.green}">No harm</span><i class="em" style="font-size:${P(18, 22)}px">“there was no impact to our company.”</i></div>`,
    { u: SIDE[0], v: SIDE[1], z: 32 });
  W(S('act3')); t = go(0.6); fadeOut(ign, t, 0.4); fadeOut(rep, t, 0.4); fadeIn(noh, t + 0.2, 0.6, { scale: 0.8 });

  // =====================================================================  6. THE TRUTH (real voice vs copy)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([desk, dimD, date, phone, noh], t);
  const cmpL = el(`<div class="col center" style="align-items:center;gap:14px"><span class="hd" style="font-size:${P(16, 20)}px">The real voice</span>${wave(16, COL.teal, 'w2')}<span class="lbl ui" style="font-size:${P(18, 22)}px;color:${COL.teal}">a real person</span></div>`,
    { u: P(-3.3, 0), v: P(0.2, 2.4), cls: 'chip s-teal', z: 31 });
  const cmpR = el(`<div class="col center" style="align-items:center;gap:14px"><span class="hd" style="font-size:${P(16, 20)}px">The copy</span>${wave(16, COL.red, 'w3')}<span class="lbl ui" style="font-size:${P(18, 22)}px;color:${COL.red}">🖥️ made by a computer</span></div>`,
    { u: P(3.3, 0), v: P(0.2, -1.4), cls: 'chip s-red', z: 31 });
  const same = el(`<span class="disp" style="font-size:${P(40, 40)}px">=</span>`, { u: P(0, 0), v: P(0.2, 0.5), z: 31 });
  const q1 = el(line('Who was calling?', COL.ink, P(40, 36)), { u: 0, v: P(2.7, 5.0), z: 31 });
  set(q1, t, { o: 1 });
  W(S('rev1') + dur('rev1') * 0.5); fadeIn(cmpL, go(0.5), 0.5, { shift: [0, 0.15] });
  const dfk = el(`<div class="col center" style="align-items:center;gap:6px"><span class="chip small f-red hd" style="font-size:${P(16, 20)}px">Deepfake</span><i class="em" style="font-size:${P(19, 22)}px;color:#eef2f7">a voice copied by a computer, so it sounds like a real person</i></div>`,
    { u: 0, v: P(-2.6, -4.2), z: 31, style: 'white-space:normal;width:' + P(760, 700) + 'px' });
  W(S('rev2') + 0.2); t = go(0.6); fadeIn(cmpR, t, 0.5, { shift: [0, 0.15] }); fadeIn(same, t + 0.3, 0.4); fadeIn(dfk, t + 0.6, 0.5);
  const pret = el(line('Someone pretending to be the chief executive.', COL.red, P(30, 28)), { u: 0, v: P(2.7, 5.0), z: 31, style: 'white-space:normal;width:' + P(1000, 700) + 'px;text-align:center' });
  W(S('rev3')); t = go(0.5); fadeOut(q1, t, 0.3); fadeIn(pret, t + 0.2, 0.5);
  const want = el(`<span class="ui" style="font-size:${P(20, 22)}px">What did they want? <b>Not published.</b></span>`, { u: 0, v: P(-3.4, -5.6), cls: 'chip s-ice', z: 31 });
  W(S('rev4') + 0.1); fadeIn(want, go(0.5), 0.5);
  // the waves move while the voices "speak"
  for (const w of [cmpL, cmpR]) w.fn = (tt, st, n) => { [...n.querySelectorAll('.wv i')].forEach((b, i) => { b.style.transform = `scaleY(${0.35 + 0.65 * Math.abs(Math.sin(tt * 8 + i * 1.1))})`; }); };

  // =====================================================================  7. TELLING OTHERS
  W(S('end1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([cmpL, cmpR, same, dfk, pret, want], t);
  const post = el(`<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>The company's blog · 10 April 2024</div>` +
    `<div style="padding:22px 28px;display:flex;flex-direction:column;gap:12px"><span class="hd" style="font-size:13px;color:#6b7785">Warning for everyone</span>` +
    `<div style="font:700 ${P(28, 30)}px var(--disp)">An employee got a fake call in the voice of our chief executive.</div>` +
    `<div style="font-size:${P(18, 21)}px;color:#45505e">What happened, and how to spot it. (summary, rebuilt)</div></div>`,
    { u: P(-2.2, 0), v: P(0.3, 2.2), w: P(7.2, 7.4), cls: 'bank', z: 31 });
  const partners = el(`<div class="col center" style="align-items:center;gap:12px"><div class="lbl" style="gap:18px">${[1, 2, 3].map(() => svgBld(COL.teal).replace('width="22" height="20"', 'width="56" height="50"')).join('')}</div><span class="ui" style="font-size:${P(19, 22)}px;white-space:normal;width:${P(300, 520)}px;text-align:center">working with other security companies</span></div>`,
    { u: P(4.3, 0), v: P(0.3, -2.6), cls: 'chip s-teal', z: 31 });
  set(post, t, { o: 0 }); fadeIn(post, t + 0.3, 0.6, { shift: [0, 0.2] });
  W(S('end1') + dur('end1') * 0.6); fadeIn(partners, go(0.6), 0.6, { scale: 0.85 });

  // =====================================================================  8. THE TRICK
  W(S('trick1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([post, partners], t);
  const tr1 = el(`<div class="lbl warning-pair" style="gap:28px"><span class="chip s-ice hd" style="font-size:${P(20, 22)}px">🗣️ A voice you know</span><span class="disp" style="font-size:40px">+</span><span class="chip s-red hd" style="font-size:${P(20, 22)}px">⏱️ A reason to hurry</span></div>`,
    { u: 0, v: P(1.6, 3.6), z: 31, style: P('', 'transform-origin:center') , s: P(1, 0.82) });
  W(S('trick1') + 0.6); fadeIn(tr1, go(0.6), 0.6, { shift: [0, 0.15] });
  const card = (ic, s, ok) => `<div class="lbl" style="gap:14px;font:600 ${P(22, 25)}px var(--ui)">${ok ? check(COL.green, 30) : cross(COL.red, 28)}<span${ok ? '' : ' style="text-decoration:line-through;color:#93a3b8"'}>${ic} ${s}</span></div>`;
  const tr2 = el(`<div class="col" style="gap:16px"><span class="hd" style="font-size:${P(15, 20)}px;color:${COL.gold}">The signs the company named</span>${card('📱', 'A strange way to arrive', true)}${card('⏱️', 'The pressure to hurry', true)}${card('🗣️', 'How the voice sounded', false)}</div>`,
    { u: 0, v: P(-1.1, -0.6), cls: 'chip', z: 31, props: { k: 0 } });
  W(S('trick2') + 0.1); fadeIn(tr2, go(0.6), 0.6, { shift: [0, 0.15] });
  const tr3 = el(line('A voice alone is never proof.', COL.gold, P(34, 32)), { u: 0, v: P(-3.2, -4.4), z: 31 });
  W(S('trick3') + dur('trick3') * 0.45); fadeIn(tr3, go(0.6), 0.6, { shift: [0, 0.12] });

  // =====================================================================  9. NOW IMAGINE (you hold the phone)
  W(S('back1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([tr1, tr2, tr3], t);
  const imag = el('Imagine', { u: -VW / 2 + 0.4, v: VH / 2 - P(0.4, 0.75), anchor: 'tl', cls: 'chip small f-green hd', z: 40, style: 'font-size:14px' });
  const desk2 = X.scenePic('scenes/invoice.png', { z: 5 }), dim2 = cover(1, 20);
  [imag, desk2].forEach(x => set(x, t, { o: 1 })); set(dim2, t, { o: 0.55 });
  set(phone, t, { o: 1, lock: 0, chat: 0, call: 1, ring: 1, copy: 0, decl: 0, m: 0 });
  const b2 = side(`${chipH('🗣️ A voice you know', 's-ice')}${chipH('📱 An app you never use for work', 's-red')}${chipH('⏱️ Hurry!', 's-red')}`);
  W(S('back2') + 0.2); fadeIn(b2, go(0.6), 0.6, { shift: [0, 0.12] });
  const b3 = side(line('You do not answer.', COL.ink, P(36, 34)), P(-2.0, -2.2));
  W(S('back3') + 0.1); t = go(0.6); to(phone, t, 0.4, { decl: 1 }); to(phone, t + 0.5, 0.3, { ring: 0, call: 0, decl: 0 }); fadeIn(b3, t, 0.5, { shift: [0, 0.12] });
  const chk = side(`<div class="bank" style="width:${P(560, 600)}px"><div class="bk-bar">Company chat · your boss</div><div style="padding:16px 20px;display:flex;flex-direction:column;gap:10px;font:${P(18, 22)}px var(--ui)">` +
    `<div class="bb me" style="align-self:flex-end">Hi. Did you just call me on a chat app?</div><div class="bb them">No. That was not me. Please tell the security team.</div></div></div>`);
  W(S('back4') + 0.1); t = go(0.6); [b2, b3].forEach(x => fadeOut(x, t, 0.4)); fadeIn(chk, t + 0.2, 0.6, { shift: [0, 0.15] });
  const tell = side(`<span class="lbl ui" style="font-size:${P(24, 26)}px;color:${COL.green}">${check(COL.green, 28)}Told the security team</span>` + line('One quiet no. The trick is over.', COL.gold, P(30, 30)), P(-2.6, -2.6));
  W(S('back5') + 0.2); t = go(0.6); to(phone, t, 0.4, { chat: 1 }); to(phone, t + 0.4, 0.05, { m: 2 }); fadeIn(tell, t + 0.3, 0.5, { shift: [0, 0.12] });

  // =====================================================================  10. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, desk2, dim2, phone, chk, tell], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 36)}px">Voice phishing</div>` +
    `<div class="disp" style="font-size:${P(30, 26)}px;color:${COL.gold}">“vishing” · with a copied voice: a voice clone</div></div>`, { u: 0, v: P(1.7, 3.8), z: 30, style: 'white-space:normal;width:' + P(1100, 740) + 'px' });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  // how a voice is copied: a short video online -> computer -> the same voice
  const vid = el(`<div style="position:relative;width:190px;height:120px;background:#1b2738;border-radius:12px;overflow:hidden"><img src="${art}cast/p1_a.png" style="position:absolute;bottom:0;left:50%;transform:translateX(-50%);height:92%"><svg style="position:absolute;right:8px;top:8px" width="20" height="22" viewBox="0 0 22 24"><path d="M2 2 L20 12 L2 22 Z" fill="${COL.red}"/></svg></div>`,
    { u: P(-4.2, 0), v: P(-0.9, 1.2), z: 31 });
  const arrow = (rot) => `<svg width="90" height="26" viewBox="0 0 90 26" style="transform:rotate(${rot}deg)"><path d="M2 13 H74" stroke="${COL.ice}" stroke-width="4"/><path d="M70 3 L88 13 L70 23 Z" fill="${COL.ice}"/></svg>`;
  const a1 = el(arrow(P(K.rtl ? 180 : 0, 90)), { u: P(-2.55, 0), v: P(-0.9, 0.0), z: 31 });
  const pc = el(`<span style="font-size:70px">🖥️</span>`, { u: P(-1.0, 0), v: P(-0.9, -1.15), z: 31 });
  const a2 = el(arrow(P(K.rtl ? 180 : 0, 90)), { u: P(0.55, 0), v: P(-0.9, -2.3), z: 31 });
  const out = el(`<div class="col center" style="align-items:center;gap:8px">${wave(12, COL.red, 'w4')}<span class="ui" style="font-size:${P(18, 22)}px">the same voice, saying anything</span></div>`, { u: P(3.4, 0), v: P(-0.9, -3.6), z: 31 });
  out.fn = (tt, st, n) => { [...n.querySelectorAll('.wv i')].forEach((b, i) => { b.style.transform = `scaleY(${0.35 + 0.65 * Math.abs(Math.sin(tt * 8 + i * 1.1))})`; }); };
  W(S('idea3') + 0.1); t = go(1.6); [vid, a1, pc, a2, out].forEach((x, i) => fadeIn(x, t + i * 0.3, 0.4, { scale: 0.85 }));
  const call4 = el(`<span class="ui" style="font-size:${P(20, 24)}px">📞 Then the thief calls, or leaves voice messages</span>`, { u: 0, v: P(-3.1, -5.3), cls: 'chip s-red', z: 31 });
  W(S('idea4') + 0.1); fadeIn(call4, go(0.5), 0.5, { shift: [0, 0.12] });
  // FBI 2025
  const fbi = el(`<div class="col center" style="align-items:center;gap:12px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">FBI warning · May 2025</span>` +
    `<span class="disp" style="font-size:${P(32, 32)}px">Computer-made voice messages pretending to be senior American officials</span>` +
    `<span class="lbl ui" style="font-size:${P(20, 23)}px;color:${COL.red}">📱 “Let's move this talk to another app.”</span></div>`, { u: 0, v: P(-0.9, -0.6), cls: 'chip', z: 31 });
  W(S('idea5')); t = go(0.5); [vid, a1, pc, a2, out, call4, name].forEach(x => fadeOut(x, t, 0.4)); fadeIn(fbi, t + 0.3, 0.6, { scale: 0.9 });
  // three steps
  const STEPS = [['1', '🗣️', 'A voice you know contacts you, often in an app you do not use for work'], ['2', '⏱️', 'It is urgent, and often secret'],
    ['3', '💸', 'It asks you to act before you can check: pay, share a code, open a link']];
  const cw = P(3.9, 7.2), chh = P(2.4, 1.6);
  const stepIt = STEPS.map(([n, ic, s], i) => el(
    `<div class="${P('col', 'lbl')}" style="${P('align-items:center;text-align:center;', '')}gap:${P(10, 16)}px;white-space:normal;width:${cw * 100 - 40}px">` +
    `<span class="lbl" style="gap:10px"><span class="num" style="font-size:26px;color:${COL.gold}">${n}</span><span style="font-size:34px">${ic}</span></span>` +
    `<span class="ui" style="font-size:${P(19, 25)}px;line-height:1.3">${s}</span></div>`,
    { u: P(-4.15 + i * 4.15, 0), v: P(0.0, 2.6 - i * 1.85), cls: 'chip s-ice step-card', z: 31, style: `height:${chh * 100}px;display:flex;align-items:center;justify-content:center` }));
  const stepT = el(`<span class="hd" style="font-size:${P(16, 22)}px">The three steps of the trick</span>`, { u: 0, v: P(1.9, 4.4), z: 31 });
  W(S('idea7')); t = go(0.5); fadeOut(fbi, t, 0.4); fadeIn(stepT, t + 0.2, 0.4);
  ['idea8', 'idea9', 'idea10'].forEach((id, i) => { W(S(id) + 0.1); fadeIn(stepIt[i], go(0.45), 0.45, { shift: [0, 0.15] }); });
  const signs = el(`<div class="lbl" style="gap:14px;flex-wrap:wrap;justify-content:center;white-space:normal;width:${P(1100, 720)}px">${chipH('📱 Strange channel', 'f-red', P(17, 21))}${chipH('⏱️ Hurry', 'f-red', P(17, 21))}${chipH('🤫 Secret', 'f-red', P(17, 21))}` +
    `<span class="chip small hd" style="font-size:${P(17, 21)}px;color:#93a3b8;text-decoration:line-through">🗣️ How it sounds</span></div>`, { u: 0, v: P(-2.5, -3.9), z: 32 });
  W(S('idea11') + 0.2); fadeIn(signs, go(0.5), 0.5, { scale: 1.2 });
  const def1 = el(`<div class="lbl" style="gap:22px">${svgPhone(P(84, 80))}<div class="col" style="white-space:normal;width:${P(620, 560)}px">` +
    `<span class="hd" style="font-size:${P(16, 22)}px;color:${COL.green}">The defence</span>` +
    `<span class="disp" style="font-size:${P(30, 34)}px;line-height:1.25">Do not answer the pressure. Check with the person on a channel your company already uses.</span></div></div>`, { u: 0, v: P(0.6, 1.6), z: 31 });
  const def2 = el(`<span class="lbl ui" style="font-size:${P(21, 27)}px;white-space:normal;width:${P(640, 660)}px">${check(COL.green)}Tell your security team, even if nothing happened.</span>`,
    { u: 0, v: P(-1.8, -2.4), cls: 'chip s-green', z: 31 });
  W(S('idea12') - 0.2); t = go(0.5); [stepT, ...stepIt, signs].forEach(x => fadeOut(x, t, 0.4)); fadeIn(def1, t + 0.3, 0.5, { shift: [0, 0.15] });
  W(S('idea13')); fadeIn(def2, go(0.5), 0.5, { shift: [0, 0.15] });

  // =====================================================================  11. REMEMBER
  W(S('close1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([kick2, def1, def2], t);
  const qq = el(`<div class="col center" style="align-items:center;gap:12px"><span style="font-size:60px">📱🗣️⏱️</span>${line("A boss's voice, in a strange app, in a hurry?", COL.gold, P(36, 32))}</div>`,
    { u: 0, v: P(1.4, 2.2), z: 30, style: 'white-space:normal;width:' + P(1100, 720) + 'px;text-align:center' });
  W(S('close2') + 0.1); fadeIn(qq, go(0.6), 0.6, { shift: [0, 0.15] });
  const dc3 = dur('close3');
  const words = [['Stop.', COL.red], ['Check another way.', COL.gold], ['Tell someone.', COL.green]].map(([s, c], j) =>
    el(s, { u: 0, v: P(-0.6, -0.4) - j * P(1.0, 1.1), cls: 'disp', z: 30, style: `font-size:${P(41, 36)}px;color:${c}` }));
  words.forEach((w, j) => { W(S('close3') + dc3 * j / 3 - 0.1); fadeIn(w, go(0.35), 0.35, { shift: [0, 0.12] }); });
  W(E('close3') + 0.4);
  const endc = el(`<div class="col center" style="align-items:center;gap:20px;white-space:normal;width:${(VW - 0.8) * 100}px">` +
    `<span class="hd" style="font-size:15px;color:${COL.gold}">A true story</span><div class="disp" style="font-size:${P(40, 30)}px">The Boss's Voice</div>` +
    `<div style="font-size:${P(15, 14)}px;color:${COL.muted}">Source: LastPass blog, 10 April 2024. Concept: FBI public service announcement, 15 May 2025.</div>` +
    `<i class="em" style="font-size:${P(13, 13)}px">The phone screens and chats are rebuilt. The words of the voice, the time and the place were not published. The check at the end is imagined: it shows what you can do.</i></div>`,
    { u: 0, v: 0, z: 30 });
  t = go(0.4); [qq, ...words].forEach(x => fadeOut(x, t, 0.4));
  fadeIn(endc, go(0.7), 0.7, { shift: [0, 0.1] });
}
