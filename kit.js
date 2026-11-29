// Shared pieces for story scenes: corner cards, map labels, the office with the clerk, small icons, a time cursor.
//   import { kit } from '../kit.js';   const X = kit(K);
import { money } from './arabic.js';

// call BEFORE kit(K): wraps K.el so the scene can hand every item it makes to X.floorText
export function trackItems(K) { const list = [], el0 = K.el; K.el = (...a) => { const i = el0(...a); list.push(i); return i; }; return list; }

export function kit(K) {
  const { P, VW, VH, COL, el, to, set, fadeIn, fadeOut, cover, art } = K;
  // a cursor like Manim's clock: W(t) waits until t, go(d) plays d seconds and returns the start time
  let now = 0;
  const W = t => (now = Math.max(now, t));
  const go = d => { const s = now; now += d; return s; };
  const at = () => now;
  const fmt = (n, cur = '$') => K.rtl ? money(n, cur) : cur + Math.round(n).toLocaleString('en-US');

  const mx = VW / 2 - 0.45, TOP = VH / 2 - P(0.45, 1.2), BOT = -VH / 2 + P(1.2, 2.1);
  function hud(html, where = 'UL', o = {}) {
    const left = !K.portrait && where[1] === 'L', right = !K.portrait && where[1] === 'R', up = where[0] === 'U';
    const anchor = (up ? 't' : 'b') + (left ? 'l' : right ? 'r' : '');
    return el(html, { u: left ? -mx : right ? mx : 0, v: (up ? TOP - (o.dy || 0) : BOT + (o.dy || 0)), anchor, z: 40, cls: 'chip', ...o });
  }
  const label = (p, html, dir, cls = '', buff = 0.32) => el(html, { world: p, dir, buff, cls: 'chip small ' + cls, z: 14, s: P(1, 1.35), clamp: true });
  const mlab = (s, size = 15) => `<span class="mlab" style="font-size:${size}px">${s}</span>`;
  const dateCard = (d, s) => hud(`<div class="col"><span class="hd" style="font-size:${P(18, 15)}px;color:${COL.gold}">${d}</span>` +
    (s ? `<i class="em" style="font-size:${P(19, 17)}px;color:${COL.ink}">${s}</i>` : '') + '</div>');
  const backdrop = (z = 20) => cover(1, z);
  const svgEnv = (w, c = COL.gold) => `<svg width="${w}" height="${w * 0.67}" viewBox="0 0 90 60"><rect x="2" y="2" width="86" height="56" rx="6" fill="#fff" stroke="${c}" stroke-width="5"/><path d="M4 6 L45 34 L86 6" fill="none" stroke="${c}" stroke-width="5"/></svg>`;
  const svgPhone = (h, c = COL.green) => `<svg width="${h * 0.56}" height="${h}" viewBox="0 0 50 90"><rect x="0" y="0" width="50" height="90" rx="10" fill="${c}"/><rect x="6" y="9" width="38" height="60" fill="${COL.navy}"/><circle cx="25" cy="80" r="4" fill="${COL.navy}"/></svg>`;
  const svgMon = (w, c = COL.ice) => `<svg width="${w}" height="${w * 0.84}" viewBox="0 0 50 42"><rect x="0" y="0" width="50" height="34" rx="4" fill="${c}"/><rect x="22" y="34" width="6" height="5" fill="${c}"/><rect x="12" y="38" width="26" height="4" fill="${c}"/></svg>`;
  const svgBld = (c = COL.teal) => `<svg width="22" height="20" viewBox="0 0 62 56"><path d="M2 20 L31 2 L60 20 Z" fill="${c}"/><rect x="8" y="24" width="7" height="22" fill="${c}"/><rect x="22" y="24" width="7" height="22" fill="${c}"/><rect x="36" y="24" width="7" height="22" fill="${c}"/><rect x="50" y="24" width="7" height="22" fill="${c}"/><rect x="2" y="48" width="58" height="7" fill="${c}"/></svg>`;
  const check = (c = COL.green, s = 22) => `<svg width="${s}" height="${s * 0.8}" viewBox="0 0 26 20"><path d="M2 10 L9 17 L24 2" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  const cross = (c = COL.red, s = 22) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24"><path d="M3 3 L21 21 M21 3 L3 21" stroke="${c}" stroke-width="4" stroke-linecap="round"/></svg>`;

  // the office picture with the clerk (three poses); grows out of a map point when the camera dives in
  const IMG_V = P(0.0, 3.6), CH = P(4.3, 3.0), ANCH = P([-1.5, -3.5], [2.0, 1.55]);
  const IMG_H = VW * 941 / 1672, clerkH = [582, 543, 579], clerkW = [482, 472, 522];
  const SCREEN = [ANCH[0] - 0.17 * CH, ANCH[1] + 0.72 * CH], HEAD = [ANCH[0] - 0.55 * CH, ANCH[1] + 0.9 * CH];
  function office(pose = 1) {
    const px = x => x * 100, L = (u, v) => [px(u + VW / 2), px(VH / 2 - v)];
    const [ix, iy] = L(-VW / 2, IMG_V + IMG_H / 2), [ax, ay] = L(...ANCH);
    let h = `<div style="position:absolute;inset:0;background:${COL.navy}"></div><img src="${art}office.png" style="left:${ix}px;top:${iy}px;width:${px(VW)}px">`;
    for (let i = 0; i < 3; i++) {
      const hh = CH * clerkH[i] / 582, ww = hh * clerkW[i] / clerkH[i];
      h += `<img class="clerk" src="${art}clerk${i + 1}.png" style="left:${ax - px(ww)}px;top:${ay - px(hh)}px;height:${px(hh)}px;opacity:0">`;
    }
    const o = el(h, { u: 0, v: 0, z: 5, cls: 'office', style: `width:${VW * 100}px;height:${VH * 100}px;overflow:hidden` });
    const imgs = [...o.node.querySelectorAll('.clerk')];
    o.poses = [[-1, pose]];
    o.fn = tt => { let p = 1; for (const [a, b] of o.poses) if (tt >= a) p = b; imgs.forEach((im, i) => { im.style.opacity = i + 1 === p ? 1 : 0; }); };
    o.pose = (tt, p) => o.poses.push([tt, p]);
    return o;
  }
  // a mail window; parts listed in `parts` fade in through props of the same name (0..1)
  function mail({ name, tag = '', sub, lines, acct = null, u, v, w, z = 15 }) {
    const html = `<div class="bar"><span class="dots"><i></i><i></i><i></i></span>Inbox</div><div class="body">` +
      `<div class="who p-head"><span class="ava">${name[0]}</span><span class="p-name">${name}</span>${tag ? ` <span class="tag p-tag">${tag}</span>` : ''}</div>` +
      `<div class="sub p-sub">${sub}</div>` +
      lines.map((s, i) => `<div class="ln p-l${i}"><span class="tx">${s}</span></div>`).join('') +
      (acct ? `<div class="acct p-acct"><span class="hd" style="font-size:11px;color:#b7791f">New account</span><b>${acct}</b></div>` : '') +
      `<div class="note p-note"${K.rtl ? ' hidden style="display:none"' : ''}>Rebuilt for this lesson. The real wording was not published.</div></div>`;
    const props = { head: 0, tag: 0, sub: 0, acct: 0, note: 0, hl: 0 };
    lines.forEach((_, i) => { props['l' + i] = 0; props['y' + i] = 1; });
    const m = el(html, { u, v, w, z, cls: 'mail', props });
    const q = s => m.node.querySelector(s);
    const parts = { head: q('.p-head'), tag: q('.p-tag'), sub: q('.p-sub'), acct: q('.p-acct'), note: q('.p-note') };
    lines.forEach((_, i) => { parts['l' + i] = q('.p-l' + i); });
    const texts = lines.map((_, i) => q(`.p-l${i} .tx`)), nameEl = q('.p-name');
    m.fn = (tt, st) => {
      for (const k in parts) if (parts[k]) parts[k].style.opacity = st[k];
      lines.forEach((s, i) => { texts[i].textContent = K.reveal(s, st['y' + i]); });
      nameEl.style.outline = st.hl > 0.01 ? `3px solid rgba(251,191,36,${st.hl})` : 'none'; nameEl.style.outlineOffset = '4px'; nameEl.style.borderRadius = '4px';
    };
    return m;
  }
  // an online-banking payments screen; prop n = how many rows are sent so far (rows appear one by one, newest on top)
  //   rows: [{date, to, amount}], cur: '$' | 'HK$'
  //   rows: [[cell, cell], ...] (the "Sent ✓" column is added); top: (k) => html for the line above the list
  function bank({ title = 'Online banking · Payments', cols, rows, top, u = 0, v = 0, w = P(8.6, 7.4), z = 30, show = P(6, 7) }) {
    const g = `grid-template-columns:${cols.map(() => '1.4fr').join(' ')} .8fr`;
    const h = `<div class="bk-bar"><span class="dots"><i></i><i></i><i></i></span>${title}</div><div class="bk-top"></div>` +
      `<div class="bk-head" style="${g}">${cols.map(c => `<span>${c}</span>`).join('')}<span></span></div><div class="bk-rows"></div>`;
    const b = el(h, { u, v, w, z, cls: 'bank', props: { n: 0 }, style: `--bkf:${P(16, 23)}px` });
    const box = b.node.querySelector('.bk-rows'), topEl = b.node.querySelector('.bk-top');
    let lastK = -1;
    b.fn = (tt, st) => {
      const k = Math.max(0, Math.min(rows.length, Math.floor(st.n + 1e-6)));
      if (k === lastK) return; lastK = k;
      const vis = rows.slice(Math.max(0, k - show), k).reverse();
      box.innerHTML = vis.map((r, i) => `<div class="bk-row${i === 0 ? ' new' : ''}" style="${g}">${r.map(c => `<span>${c}</span>`).join('')}<span class="ok">${K.rtl ? '✓ تم الإرسال' : 'Sent ✓'}</span></div>`).join('');
      topEl.innerHTML = top ? top(k) : '';
    };
    return b;
  }
  // Arabic on the phone only: text that is truly unreadable (under 2.5% of the 14.22-unit stage height = 35.5 px) is raised to 3.2% (46 px).
  // Everything already readable, and every position, stays as designed. `items` = what trackItems collected.
  function floorText(items, to = 46, below = 35.5) {
    if (!(K.rtl && K.portrait) || !items.length) return;
    const stage = items[0].node.closest('.sv-stage'), byNode = new Map(items.map(it => [it.node, it]));
    for (const e of stage.querySelectorAll('*')) {
      if (e.closest('svg') || e.closest('.bk-rows')) continue;
      if (!(e.matches('.tx,.note,.ok,.tname,.mtitle,.mlab,.ava,.tag,.dd') || [...e.childNodes].some(c => c.nodeType === 3 && c.textContent.trim()))) continue;
      let s = 1; for (let p = e; p && p !== stage; p = p.parentElement) s *= byNode.get(p)?.init.s || 1;
      if (parseFloat(getComputedStyle(e).fontSize) * s < below) e.style.setProperty('font-size', to / s + 'px', 'important');
    }
  }  // a full-frame picture (ChatGPT art) as a scene background
  const scenePic = (file, o = {}) => el(`<img src="${art}${file}" style="display:block;width:${VW * 100}px;height:${VH * 100}px;object-fit:cover">`, { u: 0, v: 0, z: 5, ...o });
  return { floorText, W, go, at, fmt, bank, scenePic, hud, label, mlab, dateCard, backdrop, svgEnv, svgPhone, svgMon, svgBld, check, cross, office, mail,
    SCREEN, HEAD, ANCH, CH, TOP, BOT, get now() { return now; } };
}
