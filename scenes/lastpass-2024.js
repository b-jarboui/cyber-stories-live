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

  // ---------- illustrated scenes (rule 14): web/art/lastpass-2024/scNN.png fill the frame, slow push-in or pan (props zm, fx, fy).
  // Phone: the same picture cropped onto the person (focus fx/fy), never letterboxed.
  const IA = 1672 / 941, FW = VW * 100, FH = VH * 100, F = (id, f) => S(id) + dur(id) * f;
  let pz = 20;
  function pic(n, init) {
    const it = el(`<div style="position:relative;width:${FW}px;height:${FH}px;overflow:hidden;background:${COL.navy}"><img src="${art}lastpass-2024/sc${n}.png" style="position:absolute;left:0;top:0;max-width:none"></div>`,
      { u: 0, v: 0, z: ++pz, props: { zm: 1, fx: 0.5, fy: 0.5, ...init } });
    const img = it.node.querySelector('img');
    it.fn = (tt, st) => {
      const iw = Math.max(FW, FH * IA) * st.zm, ih = iw / IA;
      const x = Math.min(0, Math.max(FW - iw, FW / 2 - st.fx * iw)), y = Math.min(0, Math.max(FH - ih, FH / 2 - st.fy * ih));
      img.style.width = iw + 'px'; img.style.height = ih + 'px'; img.style.transform = `translate(${x}px,${y}px)`;
    };
    return it;
  }
  const drift = (it, t0, d, p) => to(it, t0, d, p, 'linear');
  // captions on a dark band, text at least 6% of the frame height
  const CAP = P(50, 86);
  const ct = (s, c = COL.ink, k = 1, it = false) => `<div style="font-family:var(--disp);font-weight:${it ? 600 : 800};${it ? 'font-style:italic;' : ''}font-size:${Math.round(CAP * k)}px;line-height:1.16;color:${c}">${s}</div>`;
  const band = (inner, [u, v, anchor], maxW) => el(`<div style="box-sizing:border-box;width:max-content;max-width:${maxW}px;text-align:center;white-space:normal;background:rgba(8,14,26,.82);border-radius:${CAP * 0.34}px;padding:${CAP * 0.26}px ${CAP * 0.5}px ${CAP * 0.3}px;box-shadow:0 10px 34px rgba(0,0,0,.4);display:flex;flex-direction:column;align-items:center;gap:${CAP * 0.12}px">${inner}</div>`,
    { u, v, anchor, z: 33 });
  const BOT_ = [0, -VH / 2 + 0.3, 'b'], BW = P(1240, 750);
  const SIDE1 = P([4.15, 0.9, 'c'], [0, VH / 2 - 0.3, 't']), SW1 = P(570, 750);   // sc01: over the monitor's back (laptop), the window (phone)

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
  // sc01: the employee at her desk, worried, the phone glowing. The phone close-up sits beside her (laptop: over the shelf; phone: low left).
  const dimD = cover(1, 20);
  const sc1 = pic('01', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.5, fy: 0.5 }));
  const PHS = P({ u: -5.15, v: 0.05, s: 0.62 }, { u: -2.75, v: -3.05, s: 0.46 });
  W(S('call1') - 0.3); t = go(0.6); fadeOut(what, t, 0.4); fadeIn(sc1, t, 0.7);
  if (K.portrait) fadeOut(date, t, 0.4);
  drift(sc1, S('call1'), E('turn') - S('call1'), P({ zm: 1.12, fx: 0.46, fy: 0.46 }, { zm: 1.08, fx: 0.49, fy: 0.5 }));
  set(phone, t, { call: 0, copy: 0, ring: 0, lock: 1, n: 0, ...PHS }); fadeIn(phone, t + 0.3, 0.6, { shift: [0, -0.3] });
  const nOf = [[S('call1') + 0.4, 1], [S('call1') + dur('call1') * 0.35, 2], [S('call1') + dur('call1') * 0.55, 3], [S('call1') + dur('call1') * 0.8, 4]];
  nOf.forEach(([tt, n]) => to(phone, tt, 0.05, { n }));
  const lab2 = band(ct('On a chat app', COL.gold, 0.72) + ct('Calls. Texts. A voicemail.'), SIDE1, SW1);
  W(S('call2') + 0.1); fadeIn(lab2, go(0.5), 0.5, { scale: 0.97 }); to(phone, X.now, 0.05, { n: 5 });
  const lab3 = band(ct('From the chief executive?') + ct('the head of the whole company', '#eef2f7', 0.72, true), SIDE1, SW1);
  W(S('call3') + 0.1); t = go(0.5); fadeOut(lab2, t, 0.2); fadeIn(lab3, t + 0.22, 0.4, { scale: 0.97 }); to(phone, X.now, 0.05, { n: 6 });
  const unk = band(ct('🎙️ ?', COL.gold, 0.9) + ct('What the voice said was not published. We will not guess.'), SIDE1, SW1);
  W(S('call4')); t = go(0.5); fadeOut(lab3, t, 0.2); fadeIn(unk, t + 0.22, 0.4, { scale: 0.97 });
  // the two strange signs (laptop: stacked on the monitor's back; phone: one at the top, one at the bottom)
  const sign1 = band(ct('⚠️ Not how the company talks to its staff', COL.red), P([4.15, 1.45, 'c'], [0, VH / 2 - 0.3, 't']), SW1);
  const sign2 = band(ct('⏱️ Hurry! Hurry!', COL.red), P([4.15, -0.55, 'c'], BOT_), SW1);
  W(S('call5') - 0.2); fadeOut(unk, go(0.4), 0.3);
  W(S('call5') + dur('call5') * 0.3); fadeIn(sign1, go(0.4), 0.4, { scale: 1.15 });
  W(S('call5') + dur('call5') * 0.72); fadeIn(sign2, go(0.4), 0.4, { scale: 1.15 });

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
  const ign = band(ct('Ignored.') + ct('No answer. No reply.', '#eef2f7', 0.72, true), SIDE1, SW1);
  W(S('act1') + dur('act1') * 0.55); t = go(0.6); to(phone, t, 0.5, { lock: 0, call: 1, ring: 0 }); to(phone, t + 0.3, 0.4, { decl: 1 }); fadeIn(ign, t, 0.5, { scale: 0.97 });
  to(phone, t + 1.0, 0.3, { decl: 0, call: 0 });
  // sc02: she sends a report to the security team on her computer, the phone set aside
  const sc2 = pic('02', P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.45, fy: 0.5 }));
  const rep = band(ct('Told the security team.', COL.green), BOT_, BW);
  W(S('act2') - 0.3); t = go(0.6); fadeIn(sc2, t, 0.6); fadeOut(sc1, t + 0.65, 0.05); fadeOut(phone, t, 0.4); fadeOut(ign, t, 0.3); fadeIn(rep, t + 0.5, 0.5, { scale: 0.97 });
  drift(sc2, S('act2'), E('act3') - S('act2'), P({ zm: 1.14, fx: 0.6, fy: 0.52 }, { zm: 1.04, fx: 0.6, fy: 0.5 }));
  const noh = band(`<div class="lbl" style="gap:${CAP * 0.3}px;justify-content:center">${check(COL.green, Math.round(CAP * 1.1))}${ct('No harm', COL.green)}</div>` + ct('“there was no impact to our company.”', '#eef2f7', 1, true), BOT_, BW);
  W(S('act3')); t = go(0.5); fadeOut(rep, t, 0.2); fadeIn(noh, t + 0.22, 0.5, { scale: 0.97 });

  // =====================================================================  6. THE TRUTH (real voice vs copy)
  W(S('rev1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([desk, dimD, date, phone, noh, sc2], t);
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
  set(phone, t, { o: 1, lock: 0, chat: 0, call: 1, ring: 1, copy: 0, decl: 0, m: 0, u: P(-3.4, 0), v: P(-0.1, 2.0), s: 1 });
  const b2 = side(`${chipH('🗣️ A voice you know', 's-ice')}${chipH('📱 An app you never use for work', 's-red')}${chipH('⏱️ Hurry!', 's-red')}`);
  W(S('back2') + 0.2); fadeIn(b2, go(0.6), 0.6, { shift: [0, 0.12] });
  const b3 = side(line('You do not answer.', COL.ink, P(36, 34)), P(-2.0, -2.2));
  W(S('back3') + 0.1); t = go(0.6); to(phone, t, 0.4, { decl: 1 }); to(phone, t + 0.5, 0.3, { ring: 0, call: 0, decl: 0 }); fadeIn(b3, t, 0.5, { shift: [0, 0.12] });
  // sc03: she checks with the boss on the company chat on her computer, the phone aside; the chat sits on top as a close-up of her screen
  const sc3 = pic('03', P({ zm: 1.04, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.45, fy: 0.5 }));
  const bbS = `font-size:${P(27, 40)}px;line-height:1.3;padding:${P(14, 18)}px ${P(18, 22)}px`;
  const chk = el(`<div class="bank" style="width:${P(600, 740)}px"><div class="bk-bar" style="font-size:${P(22, 32)}px">Company chat · your boss</div><div style="padding:${P(16, 22)}px ${P(20, 26)}px;display:flex;flex-direction:column;gap:${P(12, 16)}px;font:${P(27, 40)}px var(--ui);white-space:normal">` +
    `<div class="bb me" style="align-self:flex-end;${bbS}">Hi. Did you just call me on a chat app?</div><div class="bb them" style="${bbS}">No. That was not me. Please tell the security team.</div></div></div>`,
    { u: P(3.75, 0), v: P(0.2, -3.6), z: 32 });
  W(S('back4') - 0.3); t = go(0.6); fadeIn(sc3, t, 0.6); [b2, b3].forEach(x => fadeOut(x, t, 0.3)); fadeOut(phone, t, 0.4); fadeIn(chk, t + 0.6, 0.6, { shift: [0, 0.15] });
  drift(sc3, S('back4'), E('back5') - S('back4'), P({ zm: 1.12, fx: 0.46, fy: 0.46 }, { zm: 1.04, fx: 0.5, fy: 0.5 }));
  const tell = band(`<div class="lbl" style="gap:${CAP * 0.3}px;justify-content:center">${check(COL.green, Math.round(CAP * 1.1))}${ct('Told the security team', COL.green)}</div>` + ct('One quiet no. The trick is over.', COL.gold), BOT_, BW);
  W(S('back5') + 0.1); t = go(0.5); fadeOut(chk, t, 0.3); fadeIn(tell, t + 0.3, 0.5, { scale: 0.97 });

  // =====================================================================  10. THE IDEA BEHIND IT
  W(S('idea1') - 0.5); t = go(0.35) + 0.35; go(0.35);
  dip(t);
  hideAt([imag, desk2, dim2, phone, chk, tell, sc3], t);
  const kick2 = el('The idea behind it', { u: 0, v: VH / 2 - P(0.55, 1.3), cls: 'chip small f-gold hd', z: 30, style: 'font-size:14px' });
  fadeIn(kick2, t + 0.2, 0.4);
  const name = el(`<div class="col center" style="align-items:center;gap:${P(14, 10)}px"><div class="disp" style="font-size:${P(46, 36)}px">Voice phishing</div>` +
    `<div class="disp" style="font-size:${P(30, 26)}px;color:${COL.gold}">“vishing” · with a copied voice: a voice clone</div></div>`, { u: 0, v: P(1.7, 3.8), z: 30, style: 'white-space:normal;width:' + P(1100, 740) + 'px' });
  W(S('idea2')); fadeIn(name, go(0.6), 0.6, { shift: [0, 0.15] });
  // sc04 (general illustration): a man records himself; the screen shows his face and two sound waves: a recording becomes a copied voice.
  // Phone: the frame pans from the man and the camera to the screen.
  const sc4 = pic('04', P({ zm: 1, fx: 0.5, fy: 0.5 }, { zm: 1, fx: 0.3, fy: 0.5 }));
  W(S('idea3') - 0.3); t = go(0.6); fadeIn(sc4, t, 0.6); fadeOut(name, t, 0.3);
  drift(sc4, S('idea3'), E('idea4') - S('idea3'), P({ zm: 1.12, fx: 0.6, fy: 0.5 }, { zm: 1.04, fx: 0.72, fy: 0.5 }));
  const out = band(ct('the same voice, saying anything', COL.gold), BOT_, BW);
  W(F('idea3', 0.5)); fadeIn(out, go(0.5), 0.5, { scale: 0.97 });
  const call4 = band(ct('📞 Then the thief calls, or leaves voice messages'), BOT_, BW);
  W(S('idea4') + 0.1); t = go(0.5); fadeOut(out, t, 0.2); fadeIn(call4, t + 0.22, 0.4, { scale: 0.97 });
  // FBI 2025
  const fbi = el(`<div class="col center" style="align-items:center;gap:12px;white-space:normal;width:${P(900, 700)}px"><span class="hd" style="font-size:${P(16, 20)}px;color:${COL.gold}">FBI warning · May 2025</span>` +
    `<span class="disp" style="font-size:${P(32, 32)}px">Computer-made voice messages pretending to be senior American officials</span>` +
    `<span class="lbl ui" style="font-size:${P(20, 23)}px;color:${COL.red}">📱 “Let's move this talk to another app.”</span></div>`, { u: 0, v: P(-0.9, -0.6), cls: 'chip', z: 31 });
  W(S('idea5')); t = go(0.5); [sc4, call4].forEach(x => fadeOut(x, t, 0.4)); fadeIn(fbi, t + 0.3, 0.6, { scale: 0.9 });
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
