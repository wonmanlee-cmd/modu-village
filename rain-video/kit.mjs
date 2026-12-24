// 방과 사람을 그리는 도구 (room.html, people.html 공용)
import { penStroke, rasterPen, wash, spline, hex } from './engine.mjs';
export const makeKit = S => { const Z = P => P.map(p => [p[0] * S, p[1] * S]);
const kit = (L, seed0) => { let sd = seed0; const { col, ink, tim } = L;
  const path = (c, P) => { c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); };
  const k = {
    pen(P, w = 2.6, o = {}) { rasterPen(ink, tim, penStroke(Z(P), { w: w * S, wob: (o.wob ?? 1.3) * S, over: (o.over ?? 5) * S, gap: o.gap ?? .4, seed: sd = sd * 7 % 99991 + 3, smooth: o.smooth ?? true, alpha: o.a ?? 1, freq: .018 / S }), o.t ?? 0, o.d ?? .6, [0, 10]); },
    line(a, b, w, o = {}) { k.pen([a, b], w, { smooth: false, over: 8, ...o }); },
    knock(P, a = 1) { const q = Z(P); ink.save(); ink.globalCompositeOperation = 'destination-out'; ink.globalAlpha = a; path(ink, q); ink.fill(); ink.restore(); col.fillStyle = `rgba(255,255,255,${a})`; path(col, q); col.fill(); if (L.msk) { L.msk.fillStyle = '#000'; path(L.msk, q); L.msk.fill(); } },
    wash(P, c, a = .7, o = {}) { wash(col, Z(P), hex(c), { a, j: (o.j ?? 5) * S, layers: 3, edge: o.edge ?? .32, edgeW: 2 * S, dx: (o.dx ?? 3) * S, dy: (o.dy ?? 2) * S, seed: sd = sd * 7 % 99991 + 3, step: 6 * S, freq: (o.f ?? .02) / S }); },
    poly(P, c, w = 2.6, a = .7, o = {}) { k.knock(P); if (c) k.wash(P, c, a, o); for (let i = 0; i < P.length; i++) k.line(P[i], P[(i + 1) % P.length], w, o); },
    blob(P, c, w = 2.6, a = .7, o = {}) { const Q = spline(P, 10, true); k.knock(Q); if (c) k.wash(Q, c, a, o); if (w) k.pen([...Q.filter((_, i) => i % 3 === 0), Q[0], Q[2]], w, o); return Q; },
    in(P, f) { for (const c of [col, ink]) { c.save(); path(c, Z(P)); c.clip(); } f(); for (const c of [col, ink]) c.restore(); }
  }; return k; };
return kit; };
