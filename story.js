// Live story engine: a real event told as a film, drawn in the browser in sync with the narration (no video file).
//
// A scene module (web/scenes/<id>.js) exports  default function (K) { ... }  and only DESCRIBES the film:
// it creates items and gives them changes at times (seconds of the narration). The engine draws any moment
// directly from that description, so pause, seek and replay are exact.
//
//   Screen units: the stage is 14.22 x 8 units (laptop) or 8 x 14.22 (phone), origin in the centre, y up
//   (same numbers as the Manim films).  World units: longitude / Mercator latitude in degrees (K.merc(lon, lat)).
//
//   K.el(html, {u, v, z, o, s, cls, w, world, dir, buff, parent})  a screen item; world = anchored to a map point
//   K.to(item, t, d, {o, u, v, s, r, ...any}, ease)   change item props from time t over d seconds
//   K.fadeIn(item, t, d, {shift:[du,dv], scale}) / K.fadeOut(item, t, d, {shift, scale})
//   K.cam(t, d, center, width)       camera move (d = 0 is a cut); width = visible map width in degrees
//   K.pin / K.arc / K.coin           things drawn on the map (props o, p = progress, q = position on an arc)
//   K.tile / K.talk / K.glitch       video-call tiles with the ChatGPT cast (mouth closed / speaking / grey)
import { localizeStage, stageText } from './arabic.js';

const VWL = 14.22, VHL = 8, U = 100;                       // virtual units and stage pixels per unit

// anchor: which point of the item sits at (u, v)
const ANC = { c: '-50%, -50%', tl: '0, 0', t: '-50%, 0', tr: '-100%, 0', l: '0, -50%', r: '-100%, -50%', bl: '0, -100%', b: '-50%, -100%', br: '-100%, -100%' };
const MIRROR = Object.fromEntries([['tl', 'tr'], ['tr', 'tl'], ['l', 'r'], ['r', 'l'], ['bl', 'br'], ['br', 'bl']].map(([a, b]) => [ANC[a], ANC[b]]));
const ORIG = { c: '50% 50%', tl: '0 0', t: '50% 0', tr: '100% 0', l: '0 50%', r: '100% 50%', bl: '0 100%', b: '50% 100%', br: '100% 100%' };

const ease = {
  linear: a => a,
  smooth: a => a * a * a * (a * (6 * a - 15) + 10),
  out: a => 1 - Math.pow(1 - a, 3),
  in: a => a * a * a,
  rush: a => 1 - Math.pow(1 - a, 4),
};

export const COL = { navy: '#0a1220', land: '#14243a', edge: '#2c4768', ink: '#eef2f7', muted: '#93a3b8', teal: '#2dd4bf',
  gold: '#fbbf24', red: '#f87171', ice: '#7dd3fc', green: '#4ade80', light: '#ffdf9e' };

function mixHex(a, b, m) {
  const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const x = p(a), y = p(b);
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * m).toString(16).padStart(2, '0')).join('');
}

export function merc(lon, lat) {
  lat = Math.max(-60, Math.min(lat, 76));
  return [lon, Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360)) * 180 / Math.PI];
}

// circular arc between two points; angle > 0 bends to the left of a->b (as Manim's ArcBetweenPoints)
function arcPts(a, b, angle, n = 64) {
  if (Math.abs(angle) < 1e-6) return Array.from({ length: n + 1 }, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), r = L / (2 * Math.sin(angle / 2));
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, h = r * Math.cos(angle / 2);
  const cx = mx - dy / L * h, cy = my + dx / L * h;
  const a0 = Math.atan2(a[1] - cy, a[0] - cx);
  const R = Math.abs(r);
  return Array.from({ length: n + 1 }, (_, i) => { const t = a0 + angle * i / n; return [cx + R * Math.cos(t), cy + R * Math.sin(t)]; });
}

export async function createFilm({ mount, lesson, scene, map, artBase = 'art/', dict = null, rtl = false }) {
  const view = document.createElement('div'); view.className = 'sv';
  const cv = document.createElement('canvas'); cv.className = 'sv-map';
  const stage = document.createElement('div'); stage.className = 'sv-stage';
  view.append(cv, stage); mount.append(view);
  const ctx = cv.getContext('2d');
  let portrait = false, VW = VWL, VH = VHL, items = [], cams = [], built = false, lastT = 0;

  const idx = {}; (lesson.ids || []).forEach((id, i) => { idx[id] = i; });
  const ii = k => (typeof k === 'string' ? idx[k] : k);
  const S = (k, d = 0) => lesson.timing[ii(k)][0] + d;
  const E = (k, d = 0) => lesson.timing[ii(k)][1] + d;
  const dur = k => E(k) - S(k);

  const arabic = rtl ? localizeStage(stage, dict) : null;
  function reveal(text, progress) {
    const fraction = Math.max(0, Math.min(1, progress));
    if (!rtl) return text.slice(0, Math.round(text.length * fraction));
    const words = stageText(text, dict).trim().split(/\s+/);
    return words.slice(0, Math.ceil(words.length * fraction)).join(' ');
  }
  if (rtl) { stage.setAttribute('dir', 'rtl'); view.classList.add('ar'); }

  function build() {
    stage.textContent = '';
    items = []; cams = [];
    VW = portrait ? VHL : VWL; VH = portrait ? VWL : VHL;
    stage.style.width = VW * U + 'px'; stage.style.height = VH * U + 'px';
    if (rtl) stage.classList.toggle('portrait', portrait);
    const K = makeAPI();
    scene(K);
    arabic?.refresh();
    for (const it of items) it.tw.sort((a, b) => a.t - b.t);
    cams.sort((a, b) => a.t - b.t);
    built = true;
  }

  function makeAPI() {
    const P = (a, b) => (portrait ? b : a);
    function el(html, o = {}) {
      const node = document.createElement('div');
      node.className = 'it ' + (o.cls || '');
      if (html instanceof Node) node.append(html); else node.innerHTML = html ?? '';
      if (rtl && o.cls === 'office') {
        const artLayer = document.createElement('div');
        artLayer.className = 'office-art';
        artLayer.append(...node.childNodes);
        node.append(artLayer);
      }
      if (o.w) node.style.width = o.w * U + 'px';
      if (o.style) node.style.cssText += o.style;
      const it = { node, init: { o: o.o ?? 0, u: o.u ?? 0, v: o.v ?? 0, s: o.s ?? 1, r: o.r ?? 0, ...(o.props || {}) },
        tw: [], z: o.z ?? 10, world: o.world, dir: o.dir, buff: o.buff ?? 0.3, fn: o.fn, flow: !!o.parent, size: null,
        anc: ANC[o.anchor || 'c'], clamp: o.clamp ?? !!o.dir };
      node.style.zIndex = it.z;
      if (o.anchor) {
        const origin = ORIG[o.anchor];
        node.style.transformOrigin = rtl && !o.world ? origin.replace(/^(100%|0) /, x => x === '0 ' ? '100% ' : '0 ') : origin;
      }
      if (rtl && !o.parent && !o.world && (node.textContent.trim() || o.cls === 'num')) {
        const x = o.u ?? 0;
        const available = o.anchor?.endsWith('l') ? VW / 2 - x : o.anchor?.endsWith('r') ? VW / 2 + x : VW - 2 * Math.abs(x);
        node.style.maxWidth = Math.max(0.6, available - 0.16) * U + 'px';
      }
      (o.parent ? o.parent.node : stage).append(node);
      items.push(it);
      return it;
    }
    const to = (it, t, d, props, e = 'smooth') => { it.tw.push({ t, d: Math.max(d, 0), props, e: ease[e] || e }); return it; };
    const set = (it, t, props) => to(it, t, 0, props);
    function fadeIn(it, t, d = 0.4, { shift, scale } = {}) {
      const p0 = { o: 0 }, p1 = { o: 1 };
      if (shift) { p0.du = -shift[0]; p0.dv = -shift[1]; p1.du = 0; p1.dv = 0; }
      if (scale) { p0.s = scale * (it.init.s || 1); p1.s = it.init.s || 1; }
      set(it, t, p0); return to(it, t, d, p1, 'out');
    }
    function fadeOut(it, t, d = 0.4, { shift, scale } = {}) {
      const p1 = { o: 0 };
      if (shift) { p1.du = shift[0]; p1.dv = shift[1]; }
      if (scale) p1.s = scale;
      return to(it, t, d, p1, 'in');
    }
    function cam(t, d, c, w, e = 'smooth') { cams.push({ t, d, c, w, e: ease[e] }); }
    // things on the map (drawn on the canvas, under the screen items)
    function world(kind, data, init) {
      const it = { kind, ...data, init: { o: 0, p: 1, q: 0, ...init }, tw: [], canvas: true };
      items.push(it); return it;
    }
    const pin = (p, color = COL.teal, r = 0.085) => world('pin', { p, color, r }, {});
    const arc = (a, b, { angle = -0.45, color = COL.ice, width = 2.6, glow = true, dash = false } = {}) =>
      world('arc', { pts: arcPts(a, b, angle), color, width, glow, dash }, { p: 0 });
    const coin = (arcIt, color = COL.gold) => world('coin', { path: arcIt.pts, color }, {});
    // a state outline (map.regions[name]) that lights up: props o (outline) and f (fill)
    const region = (name, color) => world('region', { pts: map.regions[name], color }, { f: 0 });
    // an arc whose end and bend move with prop m (0..1): from a->b0 (angle0, color0) to a->b1 (angle1, color1)
    const swingArc = (a, b0, b1, { angle0 = 0.55, angle1 = -0.7, color0 = COL.teal, color1 = COL.gold, width = 4 } = {}) =>
      world('arc', { pts: arcPts(a, b0, angle0), width, glow: true, color: color0,
        at: m => ({ pts: arcPts(a, [b0[0] + (b1[0] - b0[0]) * m, b0[1] + (b1[1] - b0[1]) * m], angle0 + (angle1 - angle0) * m), color: mixHex(color0, color1, m) }) }, { m: 0, p: 1 });
    // camera follows a path from t0 to t1 (width w)
    const follow = (pts, t0, t1, w, n = 24) => { for (let i = 1; i <= n; i++) cam(t0 + (t1 - t0) * (i - 1) / n, (t1 - t0) / n, pts[Math.round((pts.length - 1) * i / n)], w, 'linear'); };
    const arcPath = (a, b, angle) => arcPts(a, b, angle);
    // a video-call tile with a cast member; n = null for an empty tile
    function tile(n, name, { w = 3.0, h = 1.9, you = false, parent = null, u = 0, v = 0, z = 10, o = 1 } = {}) {
      const box = document.createElement('div'); box.className = 'tile';
      box.style.width = w * U + 'px'; box.style.height = h * U + 'px';
      const ph = n ? `<img class="pa" src="${artBase}cast/p${n}_a.png"><img class="pb" src="${artBase}cast/p${n}_b.png"><img class="pg" src="${artBase}cast/p${n}_g.png">` : '';
      box.innerHTML = `<div class="blank"><i></i><b></b></div><div class="ppl">${ph}</div>` +
        (name || you ? `<span class="tname">${name || 'You'}</span>` : '') + '<div class="ring"></div>';
      const it = el(box, { parent, u, v, z, o, cls: parent ? 'tile-it' : '', props: { ring: 0, grey: 0, gone: 0, shake: 0, dim: 1 } });
      it.talks = []; it.glitches = [];
      const pa = box.querySelector('.pa'), pb = box.querySelector('.pb'), pg = box.querySelector('.pg');
      const ppl = box.querySelector('.ppl'), blank = box.querySelector('.blank'), ring = box.querySelector('.ring');
      it.fn = (t, st) => {
        let open = false;
        for (const [t0, t1, ph0] of it.talks) if (t >= t0 && t < t1) {
          const x = (t - t0) * 6.5 + ph0; open = (x % 1) < 0.5 && Math.sin(x * 1.7) > -0.6;
        }
        let grey = st.grey, gone = st.gone, sx = 0;
        for (const [g0, gd] of it.glitches) {
          const a = (t - g0) / gd; if (a < 0) continue;
          if (a < 0.4) sx = Math.sin(a * 90) * 0.06 * w * (1 - a);
          grey = Math.max(grey, Math.min(1, Math.max(0, (a - 0.4) / 0.25)));
          gone = Math.max(gone, Math.min(1, Math.max(0, (a - 0.65) / 0.35)));
        }
        if (pa) {
          pa.style.opacity = (1 - grey) * (open ? 0 : 1); pb.style.opacity = (1 - grey) * (open ? 1 : 0); pg.style.opacity = grey;
          ppl.style.transform = `translate(${sx * U}px, ${gone * 0.6 * h * U}px)`;
          ppl.style.opacity = 1 - gone;
        }
        blank.style.opacity = n ? gone : 1;
        ring.style.opacity = st.ring;
        box.style.opacity = st.dim;
      };
      return it;
    }
    const talk = (tl, t0, t1, phase = 0) => { tl.talks.push([t0, t1, phase]); };
    const glitch = (tl, t0, d = 0.9) => { tl.glitches.push([t0, d]); };
    // a meeting window: title bar, grid of tiles, control bar. Returns {it, tiles}
    function meeting(people, { title = 'Video call', cols = 3, tw = 3.0, th = 1.9, u = 0, v = 0, z = 30, scale = 1, ringColor } = {}) {
      const pad = 0.22, gap = 0.14, bar = 0.5, ctl = 0.62, rows = Math.ceil(people.length / cols);
      const W = cols * tw + (cols - 1) * gap + 2 * pad, H = bar + rows * th + (rows - 1) * gap + ctl;
      const win = el(`<div class="mbar" style="height:${bar * U}px"><span class="dots"><i></i><i></i><i></i></span><span class="mtitle">${title}</span></div>` +
        `<div class="mgrid" style="padding:0 ${pad * U}px;gap:${gap * U}px;grid-template-columns:repeat(${cols}, ${tw * U}px)"></div>` +
        `<div class="mctl" style="height:${ctl * U}px"><i></i><i></i><i></i><i class="hang"></i></div>`,
        { cls: 'meet', u, v, z, s: scale, style: `width:${W * U}px;height:${H * U}px` });
      const grid = win.node.querySelector('.mgrid');
      const centers = [];
      const tiles = people.map(([n, name, you], i) => {
        const tl = tile(n, name, { w: tw, h: th, you, parent: win, z: 1 });
        if (ringColor && i === 0) tl.node.querySelector('.ring').style.borderColor = ringColor;
        grid.append(tl.node);
        const c = i % cols, r = Math.floor(i / cols);
        centers.push([u + scale * (-W / 2 + pad + c * (tw + gap) + tw / 2), v + scale * (H / 2 - bar - r * (th + gap) - th / 2)]);
        return tl;
      });
      return { it: win, tiles, centers, w: W * scale, h: H * scale, top: v + H * scale / 2, bottom: v - H * scale / 2 };
    }
    // full-screen colour layer (map cover, dimmer, dip curtain)
    const cover = (op = 1, z = 20, color = COL.navy) => el('', { cls: 'cover', z, o: 0, style: `background:${color};width:${VW * U * 1.2}px;height:${VH * U * 1.2}px;`, props: { k: op } });
    // dip: fade to dark, cut the camera, fade back (things to show after it should appear at time t)
    function dip(t, c, w, d = 0.35) {
      const cur = cover(1, 200); to(cur, t - d, d, { o: 1 }, 'linear'); to(cur, t + 0.02, d, { o: 0 }, 'linear');
      if (c) cam(t, 0, c, w);
      return cur;
    }
    // world <-> screen scale at a camera width (units of the stage per degree)
    const unitsPerDeg = w => VW / w;
    return { S, E, dur, P, portrait, rtl, reveal, VW, VH, U, COL, merc, el, to, set, fadeIn, fadeOut, cam, pin, arc, coin, region, swingArc, follow, arcPath, tile, talk, glitch,
      meeting, cover, dip, unitsPerDeg, lesson, art: artBase };
  }

  // ---------------------------------------------------------------- state at time t
  function stateOf(it, t) {
    const st = { du: 0, dv: 0, ...it.init };
    for (const tw of it.tw) {
      if (t < tw.t) break;
      const a = tw.d <= 0 ? 1 : tw.e(Math.min(1, (t - tw.t) / tw.d));
      for (const k in tw.props) { const f = st[k] ?? (k === 's' ? 1 : 0); st[k] = f + (tw.props[k] - f) * a; }
    }
    return st;
  }
  // note: each change blends from the value reached by earlier changes at time t (changes rarely overlap)

  function camAt(t) {
    let c = cams.length ? cams[0].c : [0, 20], w = cams.length ? cams[0].w : 360;
    for (const k of cams) {
      if (t < k.t) break;
      const a = k.d <= 0 ? 1 : k.e(Math.min(1, (t - k.t) / k.d));
      const w1 = w * Math.pow(k.w / w, a);
      const b = Math.abs(k.w - w) < 1e-9 ? a : (w1 - w) / (k.w - w);
      c = [c[0] + (k.c[0] - c[0]) * b, c[1] + (k.c[1] - c[1]) * b]; w = w1;
    }
    return { c, w };
  }

  // ---------------------------------------------------------------- drawing
  let k = 1, pw = 0, ph = 0, dpr = 1;
  function layout() {
    const r = mount.getBoundingClientRect();
    const P = r.height > r.width * 1.1;
    if (P !== portrait || !built) { portrait = P; build(); }
    const vw = (P ? VHL : VWL) * U, vh = (P ? VWL : VHL) * U;
    k = Math.min(r.width / vw, r.height / vh);
    pw = vw * k; ph = vh * k;
    view.style.width = pw + 'px'; view.style.height = ph + 'px';
    stage.style.transform = `scale(${k})`;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(pw * dpr); cv.height = Math.round(ph * dpr);
    cv.style.width = pw + 'px'; cv.style.height = ph + 'px';
    for (const it of items) it.size = null;
    draw(lastT);
  }

  function drawMap(cam, t) {
    const pxDeg = cv.width / cam.w, W = cv.width, H = cv.height;
    const X = x => (x - cam.c[0]) * pxDeg + W / 2, Y = y => H / 2 - (y - cam.c[1]) * pxDeg;
    ctx.fillStyle = COL.navy; ctx.fillRect(0, 0, W, H);
    const poly = (pts, fill) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.stroke(); };
    ctx.lineJoin = 'round'; ctx.strokeStyle = COL.edge; ctx.lineWidth = 1.2 * dpr;
    for (const p of map.land) poly(p, COL.land);
    for (const p of map.lakes) poly(p, COL.navy);
    // city lights: real size on the map, but never bigger than a few pixels (no blobs when the camera is close)
    const sz = [0.13, 0.2, 0.3], op = [0.6, 0.8, 0.97], cap = [1.6, 2.3, 3.1];
    const x0 = cam.c[0] - cam.w / 2 - 2, x1 = cam.c[0] + cam.w / 2 + 2, hh = cam.w * H / W / 2 + 2;
    ctx.fillStyle = COL.light;
    for (let tier = 0; tier < 3; tier++) {
      const r = Math.max(0.5 * dpr, Math.min(sz[tier] * pxDeg, cap[tier] * dpr * Math.min(1, k * 1.25)));
      ctx.globalAlpha = op[tier]; ctx.beginPath();
      for (const [x, y, tt] of map.cities) {
        if (tt !== tier || x < x0 || x > x1 || Math.abs(y - cam.c[1]) > hh) continue;
        const sx = X(x), sy = Y(y); ctx.moveTo(sx + r, sy); ctx.arc(sx, sy, r, 0, 6.2832);
      }
      ctx.fill();
      if (tier === 2) {                       // soft halo round the big cities
        const R = Math.min(0.85 * pxDeg, 9 * dpr); ctx.globalAlpha = 0.1; ctx.beginPath();
        for (const [x, y, tt] of map.cities) {
          if (tt !== 2 || x < x0 || x > x1 || Math.abs(y - cam.c[1]) > hh) continue;
          const sx = X(x), sy = Y(y); ctx.moveTo(sx + R, sy); ctx.arc(sx, sy, R, 0, 6.2832);
        }
        ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    // map items
    for (const it of items) {
      if (!it.canvas) continue;
      const st = stateOf(it, t); if (st.o <= 0.003) continue;
      ctx.globalAlpha = Math.min(1, st.o);
      if (it.kind === 'pin') {
        const r = it.r * U * k * dpr, sx = X(it.p[0]), sy = Y(it.p[1]);
        for (const [m, a] of [[3.4, 0.1], [2, 0.25], [1, 1]]) {
          ctx.globalAlpha = Math.min(1, st.o) * a; ctx.fillStyle = it.color; ctx.beginPath(); ctx.arc(sx, sy, r * m, 0, 6.2832); ctx.fill();
        }
      } else if (it.kind === 'region') {
        ctx.beginPath(); it.pts.forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); ctx.closePath();
        ctx.globalAlpha = Math.min(1, st.f); ctx.fillStyle = it.color; ctx.fill();
        ctx.globalAlpha = Math.min(1, st.o) * 0.85; ctx.strokeStyle = it.color; ctx.lineWidth = 2.2 * k * dpr; ctx.stroke();
      } else if (it.kind === 'arc') {
        const A = it.at ? it.at(st.m) : it;
        const n = Math.max(1, Math.round((A.pts.length - 1) * Math.min(1, st.p)));
        const path = () => { ctx.beginPath(); A.pts.slice(0, n + 1).forEach(([x, y], i) => (i ? ctx.lineTo(X(x), Y(y)) : ctx.moveTo(X(x), Y(y)))); };
        ctx.strokeStyle = st.red > 0 ? mixHex(A.color, COL.red, Math.min(1, st.red)) : A.color; ctx.lineCap = 'round';
        ctx.setLineDash(it.dash ? [10 * k * dpr, 10 * k * dpr] : []);
        const lw = it.width * k * dpr * 1.1;
        if (it.glow) { ctx.globalAlpha = Math.min(1, st.o) * 0.16; ctx.lineWidth = lw * 3.4; path(); ctx.stroke(); }
        ctx.globalAlpha = Math.min(1, st.o); ctx.lineWidth = lw; path(); ctx.stroke();
        ctx.setLineDash([]);
        if (st.p < 1 && st.p > 0.002) { const [x, y] = A.pts[n]; ctx.fillStyle = A.color; ctx.beginPath(); ctx.arc(X(x), Y(y), 6 * k * dpr, 0, 6.2832); ctx.fill(); }
      } else if (it.kind === 'coin') {
        if (st.q <= 0.004 || st.q >= 0.996) continue;
        const f = st.q * (it.path.length - 1), i = Math.floor(f), a = f - i, p0 = it.path[i], p1 = it.path[Math.min(i + 1, it.path.length - 1)];
        const sx = X(p0[0] + (p1[0] - p0[0]) * a), sy = Y(p0[1] + (p1[1] - p0[1]) * a);
        const cr = 7.5 * k * dpr;
        ctx.fillStyle = it.color; ctx.globalAlpha = 0.22; ctx.beginPath(); ctx.arc(sx, sy, cr * 2.3, 0, 6.2832); ctx.fill();
        ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(sx, sy, cr, 0, 6.2832); ctx.fill();
      }
    }
    ctx.globalAlpha = 1;
    return { X, Y, pxDeg };
  }

  const DIRS = { UP: [0, 1], DOWN: [0, -1], LEFT: [-1, 0], RIGHT: [1, 0], UL: [-1, 1], UR: [1, 1], DL: [-1, -1], DR: [1, -1] };
  function draw(t) {
    lastT = t;
    if (!built) return;
    const cam = camAt(t);
    const pr = drawMap(cam, t);
    for (const it of items) {
      if (it.canvas) continue;
      const st = stateOf(it, t);
      const n = it.node;
      if (st.o <= 0.002) { if (n.style.visibility !== 'hidden') n.style.visibility = 'hidden'; if (it.fn && it.flow) it.fn(t, st); continue; }
      n.style.visibility = '';
      n.style.opacity = Math.min(1, st.o);
      if (it.fn) it.fn(t, st, n);
      if (it.flow) { n.style.transform = `translate(${st.du * U}px, ${-st.dv * U}px) scale(${st.s})`; continue; }
      let u = st.u + st.du, v = st.v + st.dv;
      if (it.world) {
        const sx = pr.X(it.world[0]) / dpr / k, sy = pr.Y(it.world[1]) / dpr / k;     // stage px
        u = sx / U - VW / 2; v = VH / 2 - sy / U;
        if (!it.size) it.size = [n.offsetWidth / U, n.offsetHeight / U];
        const [w, h] = rtl ? it.size.map(v => v * st.s) : it.size;
        if (it.dir) { const [dx, dy] = DIRS[it.dir]; u += (rtl ? -dx : dx) * (w / 2 + it.buff); v += dy * (h / 2 + it.buff); }
        u += st.du; v += st.dv;
        if (it.clamp) {
          const m = 0.25;                                                     // keep labels inside the picture
          u = Math.max(-VW / 2 + m + w / 2, Math.min(VW / 2 - m - w / 2, u));
          v = Math.max(-VH / 2 + m + h / 2, Math.min(VH / 2 - m - h / 2, v));
        }
      }
      // Arabic edition (Astra's rule): the layout reads from the right, so screen positions mirror; the content does not
      let anc = it.anc;
      if (rtl && !it.world) { u = -u; anc = MIRROR[it.anc] || anc; }
      n.style.transform = `translate(${(u + VW / 2) * U}px, ${(VH / 2 - v) * U}px) translate(${anc}) rotate(${-st.r}deg) scale(${st.s})`;
    }
  }

  const ro = new ResizeObserver(() => layout());
  ro.observe(mount);
  if (rtl) document.fonts.ready.then(() => { if (view.isConnected) { arabic.fit(); layout(); } });
  layout();
  return { draw, layout, get portrait() { return portrait; }, destroy() { ro.disconnect(); arabic?.destroy(); view.remove(); } };
}
