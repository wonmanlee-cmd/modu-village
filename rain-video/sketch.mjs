// 앱의 SVG 도형을 읽어 펜 선과 수채로 다시 그린다 (엔진: Lemo-Opuscar urban-sketch, MIT)
import { penStroke, rasterPen, wash, dab, rng, fbm, mix3, clamp, TAU, resample } from './engine.mjs';
export const parse = s => { const m = /rgba?\(([^)]+)\)/.exec(s); if (!m) return null; const v = m[1].split(/[ ,/]+/).map(Number); return [[v[0], v[1], v[2]], v[3] ?? 1]; };
export function mk(W, H) { const c = document.createElement('canvas'); c.width = W; c.height = H; return c.getContext('2d', { willReadFrequently: false }); }
export function layers(W, H) { const col = mk(W, H), ink = mk(W, H), tim = mk(W, H); col.fillStyle = '#fff'; col.fillRect(0, 0, W, H); tim.fillStyle = '#fff'; tim.fillRect(0, 0, W, H); return { col, ink, tim, W, H }; }
const path = (c, P) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); };
function shapePts(e, M) {               // -> [[pts, closed]...] 화면 좌표
  const T = (x, y) => [M.a * x + M.c * y + M.e, M.b * x + M.d * y + M.f], n = e.tagName, g = k => +(e.getAttribute(k) || 0);
  if (n === 'polygon' || n === 'polyline') { const v = e.getAttribute('points').trim().split(/[ ,]+/).map(Number), P = []; for (let i = 0; i < v.length; i += 2) P.push(T(v[i], v[i + 1])); return [[P, n === 'polygon']]; }
  if (n === 'line') return [[[T(g('x1'), g('y1')), T(g('x2'), g('y2'))], false]];
  if (n === 'rect' && !(g('rx') > 3)) { const x = g('x'), y = g('y'), w = g('width'), h = g('height'); return [[[T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h)], true]]; }
  let L; try { L = e.getTotalLength(); } catch { return []; } if (!L) return [];
  const k = Math.hypot(M.a, M.b), st = Math.max(.35, 3 / k), N = Math.ceil(L / st), subs = [[]]; let q = null;
  for (let i = 0; i <= N; i++) { const p = e.getPointAtLength(Math.min(L, i * st)); if (q && Math.hypot(p.x - q.x, p.y - q.y) > st * 1.6) subs.push([]); subs[subs.length - 1].push(T(p.x, p.y)); q = p; }
  const d = e.getAttribute('d') || '', closed = n !== 'path' || /z/i.test(d);
  return subs.filter(s => s.length > 1).map(s => [s, closed]);
}
const diag = P => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const [x, y] of P) { a = Math.min(a, x); b = Math.min(b, y); c = Math.max(c, x); d = Math.max(d, y); } return { x: (a + c) / 2, y: (b + d) / 2, w: c - a, h: d - b, r: Math.hypot(c - a, d - b) }; };
function strokesOf(P, closed) {          // 꺾이는 모서리에서 펜을 뗀다
  const Q = closed ? [...P, P[0]] : P, out = [[Q[0]]];
  for (let i = 1; i < Q.length; i++) { out[out.length - 1].push(Q[i]); if (i < Q.length - 1) { const a = Math.atan2(Q[i][1] - Q[i - 1][1], Q[i][0] - Q[i - 1][0]), b = Math.atan2(Q[i + 1][1] - Q[i][1], Q[i + 1][0] - Q[i][0]); let d = Math.abs(a - b); if (d > Math.PI) d = TAU - d; if (d > .6) out.push([Q[i]]); } }
  return out;
}
// 그라데이션은 멈춤 색들의 평균으로
const gradOf = (root, id) => { const g = root.ownerDocument.getElementById(id); if (!g) return null; const v = [...g.querySelectorAll('stop')].map(x => { const c = parse(getComputedStyle(x).stopColor); return c && [c[0], c[1] * +getComputedStyle(x).stopOpacity]; }).filter(Boolean); if (!v.length) return null; return [[0, 1, 2].map(i => v.reduce((a, c) => a + c[0][i], 0) / v.length), v.reduce((a, c) => a + c[1], 0) / v.length]; };
let SEED = 1; export const reseed = v => SEED = v;
export function draw(L, root, base, o) {
  const { col, ink, tim } = L, S = o.S, lw = o.lw, inv = base.inverse(); let n = 0;
  const els = root.querySelectorAll('polygon,polyline,path,rect,circle,ellipse,line,text');
  for (const e of els) {
    if (e.closest('.vsign,defs,clipPath,mask,[display=none]') || (o.skip && o.skip(e))) continue;
    const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    let op = 1; for (let a = e; a && a !== root.parentNode && a.nodeType === 1; a = a.parentElement) op *= +getComputedStyle(a).opacity; if (op < .06) continue;
    const M0 = inv.multiply(e.getScreenCTM()), M = { a: M0.a * S, b: M0.b * S, c: M0.c * S, d: M0.d * S, e: (M0.e - o.x0) * S, f: (M0.f - o.y0) * S };
    if (e.tagName === 'text') {
      if (o.noText) continue; const f = parse(cs.fill); if (!f) continue;
      const x = +(e.getAttribute('x') || 0), y = +(e.getAttribute('y') || 0); if (/[?&]w=rooms/.test(location.search) && /\p{Extended_Pictographic}/u.test(e.textContent)) { // 색 그림 문자는 방 그림에서만. 마을 간판("🎓 모두 대학교")은 아래 흰 글씨로
         col.save(); col.setTransform(M.a, M.b, M.c, M.d, M.e, M.f); col.font = `${cs.fontSize} "Noto Color Emoji"`; col.textAlign = { middle: 'center', end: 'right' }[cs.textAnchor] || 'left'; col.globalAlpha = .9; col.fillStyle = '#000'; col.fillText(e.textContent.trim(), x, y); col.restore(); const w = parseFloat(cs.fontSize) * M.a * .62, cx = M.a * x + M.e, cy = M.d * y + M.f - w * .55; ink.save(); ink.globalCompositeOperation = 'destination-out'; ink.beginPath(); ink.arc(cx, cy, w, 0, TAU); ink.fill(); ink.restore(); continue; } { const c = ink, FN = `${cs.fontWeight} ${cs.fontSize} "Noto Sans KR"`; c.save(); c.setTransform(M.a, M.b, M.c, M.d, M.e, M.f); c.font = FN; c.textAlign = { middle: 'center', end: 'right' }[cs.textAnchor] || 'left'; c.fillStyle = '#000'; if ((f[0][0] + f[0][1] + f[0][2]) > 600) { c.restore(); col.save(); col.setTransform(M.a, M.b, M.c, M.d, M.e, M.f); col.font = FN; col.textAlign = { middle: 'center' }[cs.textAnchor] || 'left'; col.fillStyle = '#fff'; col.fillText(e.textContent.trim(), x, y); col.restore(); } else { c.fillText(e.textContent.trim(), x, y); c.restore(); } }
      tim.fillStyle = '#808080'; continue;
    }
    const f = cs.fill.startsWith('url') ? (o.grad?.[/#([\w-]+)/.exec(cs.fill)[1]] ?? (o.autoGrad && gradOf(root, /#([\w-]+)/.exec(cs.fill)[1])) ?? [[250, 236, 190], .35]) : parse(cs.fill), s = parse(cs.stroke), sw = parseFloat(cs.strokeWidth) * Math.hypot(M.a, M.b);
    const fo = f ? f[1] * +cs.fillOpacity * op : 0;
    for (const [P, closed] of shapePts(e, M)) {
      const seed = SEED = SEED * 7 % 99991 + 3, D = diag(P); if (D.r < 1.2) continue; n++;
      const t0 = o.t0(D.x, D.y), pen = (Q, w, al = 1) => rasterPen(ink, tim, penStroke(Q, { w, wob: Math.min(1.5, D.r * .02) * lw * .5, over: Math.min(4.5 * lw * .6, D.r * .05), gap: .35, seed: SEED = SEED * 7 % 99991 + 3, smooth: false, alpha: al }), t0, .8, [0, 10]);
      if (fo > .02 && P.length > 2) {
        if (fo > .55) { col.fillStyle = 'rgba(255,255,255,.97)'; path(col, P); col.fill(); ink.save(); ink.globalCompositeOperation = 'destination-out'; path(ink, P); ink.fill(); ink.restore(); }
        const c = f[0], big = D.r > 26 * o.k;
        if (!big) { col.save(); col.globalCompositeOperation = 'multiply'; col.fillStyle = `rgba(${c},${.82 * Math.min(1, fo)})`; path(col, P.map(p => [p[0] + lw * .5, p[1] + lw * .3])); col.fill(); col.restore(); }
        else {
          wash(col, P, fo < .55 ? mix3(c, [92, 86, 120], .5) : c, { a: (fo < .55 ? fo * .9 : 1.0) , j: Math.min(6, D.r * .025) * o.k, layers: 3, edge: .32, edgeW: lw * .9, dx: lw * .7, dy: lw * .4, seed });
          // 안쪽 색 웅덩이: 한 번 더 얹은 물감
          if (fo > .55 && D.r > 60 * o.k) { const R = rng(seed + 5); for (let i = 0; i < 2; i++) { col.save(); path(col, P); col.clip(); const cx = D.x + (R() - .3) * D.w * .6, cy = D.y + (R() - .2) * D.h * .6, r = D.r * (.16 + R() * .16), E = [...Array(40)].map((_, k) => [cx + Math.cos(k / 40 * TAU) * r, cy + Math.sin(k / 40 * TAU) * r * .6]); wash(col, E, mix3(c, [110, 104, 140], .12), { a: .13, j: r * .28, layers: 2, edge: .12, seed: seed + i * 9, freq: 1.6 / r, step: r * .06 }); col.restore(); } }
        }
        const green = c[1] > c[2] + 12 && c[0] > 60 && Math.max(...c) - Math.min(...c) > 38, crown = o.trees && (e.tagName === 'circle' || e.tagName === 'ellipse' || (e.tagName === 'polygon' && P.length === 3)) && D.r > 34 * S / 2 && fo > .55 && green && D.w < 80 * S;
        if (crown) { const R = rng(seed + 1), N = Math.round(D.w * D.h / (34 * S * S)); col.save(); col.globalCompositeOperation = 'multiply'; for (let i = 0; i < N; i++) { const a = R() * TAU, q = Math.sqrt(R()) * 1.06, tri = P.length === 3, v = tri ? R() : 0; const x = tri ? D.x + (R() - .5) * D.w * v : D.x + Math.cos(a) * q * D.w / 2, y = tri ? D.y - D.h / 2 + v * D.h : D.y + Math.sin(a) * q * D.h / 2; const lit = (x - D.x) / D.w + (y - D.y) / D.h; const cc = lit > .15 ? mix3(c, [70, 92, 70], .45) : mix3(c, [250, 240, 150], .25); dab(col, x, y, (1.5 + R() * 3) * S * .62, R() * TAU, cc, .2 + R() * .3, seed + i); } col.restore();
          for (let i = 0; i < 5; i++) { const a0 = R() * TAU, pts = []; if (P.length === 3) break; for (let k = 0; k < 7; k++) { const a = a0 + k * .16; pts.push([D.x + Math.cos(a) * D.w / 2 * (1 + (k % 2) * .07), D.y + Math.sin(a) * D.h / 2 * (1 + (k % 2) * .07)]); } pen(pts, lw * .8, .9); }
          if (P.length === 3) for (const q of strokesOf(P, true)) pen(q, lw * .8, .85);
          continue; }
        if (fo > .55 && D.r > 9 * o.k && !(o.noInk && o.noInk(e, D))) { const w = lw * clamp(D.r / (70 * o.k), .45, 1); for (const q of strokesOf(P, closed)) pen(q, w); }
        // 그늘진 면에는 빗금
        if (fo < .3 && fo > .05 && D.r > 70 * o.k && P.length === 4 && e.tagName === 'polygon' && c[0] < 30) { col.save(); col.restore(); }
      }
      if (s && s[1] * op > .15 && !(fo > .55) && sw > 7 * o.k) { // 굵은 선(팔): 뒤를 가리고 윤곽선을 그린다
        const line = (c, w, st, op2) => { c.save(); c.globalCompositeOperation = op2; c.strokeStyle = st; c.lineWidth = w; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.stroke(); c.restore(); };
        line(col, sw, '#fff', 'source-over'); line(col, sw * .94, `rgba(${s[0]},.86)`, 'multiply'); line(ink, sw + lw * .9, 'rgba(0,0,0,.92)', 'source-over'); line(ink, sw - lw * .9, '#000', 'destination-out');
      } else if (s && s[1] * op > .15 && !(fo > .55)) { col.save(); col.globalCompositeOperation = 'multiply'; col.strokeStyle = `rgba(${s[0]},.8)`; col.lineWidth = sw; col.lineCap = 'round'; col.lineJoin = 'round'; col.beginPath(); P.forEach((p, i) => i ? col.lineTo(...p) : col.moveTo(...p)); if (closed) col.closePath(); col.stroke(); col.restore();
        if (D.r > 14 * o.k) for (const q of strokesOf(P, closed)) pen(q, lw * .55, .8); }
    }
  }
  return n;
}
