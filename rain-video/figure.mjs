// 사람: 모두의 복지관 안의 캐릭터(강당 선생님, 라디오 사랑방 이웃)와 같은 비율.
// 단위: 엉덩이가 (0,0), 어깨 -60, 머리 중심 -92(반지름 24), 발바닥 60. s 배로 키워 (cx, y) 에 놓는다.
import { ellipse, spline } from './engine.mjs';
const SKIN = '#f4d6bc', SHOE = '#5a4c44', q3 = (a, b, c, n = 12) => [...Array(n + 1)].map((_, i) => { const t = i / n, u = 1 - t; return [a[0] * u * u + 2 * b[0] * u * t + c[0] * t * t, a[1] * u * u + 2 * b[1] * u * t + c[1] * t * t]; });
export const makeFig = (k, W) => {
  const at = (cx, cy, s, f = 1) => (x, y) => [cx + x * s * f, cy + y * s];
  const F = { at, dy: 9 };
  F.shape = (P, c, w = W, a = .9) => { k.knock(P); if (c) k.wash(P, c, a, { j: 2.5, edge: .25 }); if (w) { let L = [P[0]], d = 0, per = 0; for (let i = 1; i < P.length; i++) per += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); const st = Math.max(2, Math.min(8, per / 36)); for (let i = 1; i < P.length; i++) { d += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d > st) { L.push(P[i]); d = 0; } } k.pen([...L, L[0], L[1]], w, { wob: .8, over: 1, smooth: false }); } };
  const el = (T, s, x, y, a, b, n = 40) => { const c = T(x, y); return ellipse(c[0], c[1], a * s, b * s, n); };
  // 둥근 끝의 띠: 팔, 다리
  F.limb = (T, s, a, b, c, r, col, w = W) => { const M = q3(T(...a), T(...b), T(...c), 16), R = r * s, L = [], Q = []; M.forEach((p, i) => { const u = M[Math.max(0, i - 1)], v = M[Math.min(M.length - 1, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, n = [-(v[1] - u[1]) / d, (v[0] - u[0]) / d]; L.push([p[0] + n[0] * R, p[1] + n[1] * R]); Q.unshift([p[0] - n[0] * R, p[1] - n[1] * R]); });
    const capEnd = (p, from) => { const a0 = Math.atan2(from[1] - p[1], from[0] - p[0]); return [...Array(9)].map((_, i) => [p[0] + Math.cos(a0 - i / 8 * Math.PI) * R, p[1] + Math.sin(a0 - i / 8 * Math.PI) * R]); };
    F.shape([...L, ...capEnd(M[M.length - 1], L[L.length - 1]), ...Q, ...capEnd(M[0], Q[Q.length - 1])], col, w); };
  // 소매: 어깨에서 몸통과 한 덩어리로 이어진다. 어깨 쪽에는 테두리를 긋지 않고, 겨드랑이부터 안쪽 선이 시작된다
  F.sleeve = (T, s, a, b, c, col, end = 1) => { const M = q3(a, b, c, 30), n = M.length - 1, side = [[], []], at_ = [];
    M.forEach((p, i) => { const u = M[Math.max(0, i - 1)], v = M[Math.min(n, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, w = 8.6 - 1.9 * i / n, nx = -(v[1] - u[1]) / d * w, ny = (v[0] - u[0]) / d * w; side[0].push([p[0] + nx, p[1] + ny]); side[1].push([p[0] - nx, p[1] - ny]); });
    const arc = (p, q) => { const o = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], R = Math.hypot(p[0] - q[0], p[1] - q[1]) / 2, g = Math.atan2(p[1] - o[1], p[0] - o[0]); return [...Array(9)].map((_, i) => [o[0] + Math.cos(g - i / 8 * Math.PI) * R, o[1] + Math.sin(g - i / 8 * Math.PI) * R]); };
    const cuff = arc(side[0][n], side[1][n]), top = arc(side[1][0], side[0][0]), far = p => Math.hypot(p[0], p[1] + 25), out = far(side[0][0]) > far(side[1][0]) ? 0 : 1, Z = P => P.map(p => T(...p));
    const P = Z([...side[0], ...cuff, ...[...side[1]].reverse(), ...top]); const cx = P.reduce((q, p) => [q[0] + p[0] / P.length, q[1] + p[1] / P.length], [0, 0]), In = P.map((p, i) => { const u = P[(i + P.length - 1) % P.length], v = P[(i + 1) % P.length], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, g = T(1, 0)[0] > T(0, 0)[0] ? 1 : -1; return [p[0] + (v[1] - u[1]) / d * .45 * g, p[1] - (v[0] - u[0]) / d * .45 * g]; });
    k.knock(In); k.wash(P, col, .9, { j: .5, edge: 0, dx: 0, dy: 0 });
    const inn = side[1 - out], inBody = p => Math.abs(p[0]) < 29 && p[1] > -58 && p[1] < 5; let i0 = 0; while (i0 < n * .34 && inBody(inn[i0])) i0++;
    const thin = L => { const q = L.filter((_, i) => i < 6 || i % 2 === 0 || i === L.length - 1); return q; }, sh0 = side[out][0], line = [...(sh0[1] < -51 ? [[12, -62.3], [15, -61.6], [18, -60.6], [21, -59.4], [24, -58.2]].filter(p => p[0] < Math.abs(sh0[0]) - 1).map(p => [Math.sign(sh0[0]) * p[0], p[1]]) : []), ...side[out].slice(1), ...(out === 0 ? cuff : [...cuff].reverse()), ...inn.slice(i0).reverse()];
    k.pen(Z(thin(line)), W, { wob: .7, over: 0, smooth: true }); };
  F.arm = (T, s, sh, el_, h, col) => { F.shape(el(T, s, h[0], h[1], 7.2, 7.2), SKIN, W * .8); const x = sh[0] < 0 ? -21 : 21; F.sleeve(T, s, [x, -50.5], el_, h2(el_, h), col); };
  const h2 = (e, h) => { const d = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1; return [h[0] - (h[0] - e[0]) / d * 7, h[1] - (h[1] - e[1]) / d * 7]; };
  // 머리: 얼굴은 눈웃음, 볼, 입. look 은 고개를 돌린 쪽(-1..1)
  F.head = (T, s, o, back) => { const g = (o.look || 0) * 3.4, H = o.hair || '#d9d5cf', E = (x, y, a, b) => el(T, s, x, y, a, b);
    F.shape([T(-7, -74), T(7, -74), T(7, -58), T(-7, -58)], SKIN, W * .7);
    const curls = [[-23, -80, 7], [-26, -91, 8.5], [-22, -103, 9.5], [-12, -113, 10.5], [1, -117, 11], [14, -113, 10.5], [23, -103, 9.5], [26, -91, 8.5], [23, -80, 7]];
    if (o.type === 'bun') F.shape(E(0, -122, 10.5, 9.5), H);
    if (back) { for (const d of [-1, 1]) F.shape(E(d * 24, -90, 4.5, 6), SKIN, W * .7);
      if (o.type === 'curl') { for (const [x, y, r] of [...curls, [-15, -72, 8], [0, -69, 8.5], [15, -72, 8]]) F.shape(E(x, y, r, r), H, W * .8); F.shape(E(0, -92, 18, 18), H, W * .6); } else if (o.type === 'bob') F.shape([...q3(T(0, -119), T(-29, -119), T(-28, -88)), ...q3(T(-28, -72), T(-27, -64), T(-18, -64)), ...q3(T(-18, -64), T(0, -61), T(18, -64)), ...q3(T(27, -64), T(28, -72), T(28, -88)), ...q3(T(28, -88), T(29, -119), T(0, -119))], H); else F.shape(E(0, -93, 24.5, 24), H); }
    else { // 머리카락과 얼굴은 같은 원(반지름 24)을 나눠 쓴다. 윤곽선은 한 번만, 앞머리 선만 따로 긋는다
      const hat = o.cap || o.straw, cir = (a0, a1, n = 30) => [...Array(n + 1)].map((_, i) => { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; return T(Math.cos(a) * 24, -92 + Math.sin(a) * 24); });
      if (o.type === 'short') for (const d of [-1, 1]) F.shape(E(d * 24, -89, 4.5, 6), SKIN, W * .7);
      if (o.type === 'bob') F.shape([...q3(T(0, -119), T(-28, -119), T(-28, -90)), ...q3(T(-28, -76), T(-28, -65), T(-19, -65)), ...q3(T(19, -65), T(28, -65), T(28, -76)), ...q3(T(28, -90), T(28, -119), T(0, -119))], H);
      if (o.type === 'curl' || hat) F.shape(E(0, -92, 24, 24), SKIN);
      else { const bob = o.type === 'bob', lo = cir(-20, 200), end = lo[lo.length - 1], fr = bob ? [...q3(end, T(-9, -102), T(5, -110), 10), ...q3(T(5, -110), T(18, -108), lo[0], 10)] : q3(end, T(0, -115), lo[0], 16);
        if (!bob) F.shape(E(0, -92, 24, 24), H); const P = [...lo, ...fr]; k.knock(bob ? P : P.map(p => { const c = T(0, -92), d = Math.hypot(p[0] - c[0], p[1] - c[1]), m = Math.min(1, (24 * s - W * .55) / d); return [c[0] + (p[0] - c[0]) * m, c[1] + (p[1] - c[1]) * m]; })); k.wash(P, SKIN, .9, { j: .4, edge: 0, dx: 0, dy: 0 });
        k.pen((bob ? [...P, P[0], P[1]] : fr).filter((_, i) => i % 2 === 0), W * .95, { wob: .5, over: 0 }); }
      for (const d of [-1, 1]) { k.wash(E(d * 13.5 + g, -82.5, 4.4, 3.8), '#f2a9a0', .75, { j: 1, edge: 0 }); k.pen(q3(T(d * 9 - 4 + g, -90), T(d * 9 + g, -96), T(d * 9 + 4 + g, -90), 6), W * 1.05, { over: 0, wob: .4 });
        if (o.type !== 'bob' && !o.young) k.pen(q3(T(d * 9.2 + g, -84.5), T(d * 12.6 + g, -80.5), T(d * 10.4 + g, -75.5), 6), W * .62, { over: 0, wob: .3, a: .7 }); }   // 볼의 주름 한 줄
      k.pen(q3(T(-6 + g, -80), T(g, -73), T(6 + g, -80), 6), W * .95, { over: 0, wob: .4 });
      if (o.type === 'curl') for (const [x, y, r] of curls) F.shape(E(x, y, r, r), H, W * .8);
      if (o.glasses) { for (const d of [-1, 1]) k.pen(E(d * 9 + g, -91, 7, 6.6), W * .7, { over: 1, wob: .5 }); k.line(T(-2 + g, -91), T(2 + g, -91), W * .7, { over: 0 }); } }
    if (o.cap) { const v = (o.look || 1) < 0 ? -1 : 1; if (!back) F.shape([...q3(T(v * 8, -106), T(v * 34, -112), T(v * 37, -103)), ...q3(T(v * 37, -103), T(v * 24, -99), T(v * 8, -101))], o.cap); F.shape([...q3(T(-26, -101), T(-27, -124), T(0, -123)), ...q3(T(0, -123), T(27, -124), T(26, -101)), ...q3(T(26, -101), T(0, -106), T(-26, -101))], o.cap); }
    if (o.straw) { F.shape(E(0, -105, 42, 9), '#e6c67c'); F.shape([...q3(T(-21, -106), T(-20, -130), T(0, -129)), ...q3(T(0, -129), T(20, -130), T(21, -106)), ...q3(T(21, -106), T(0, -100), T(-21, -106))], '#e6c67c'); k.pen(q3(T(-20, -109), T(0, -103), T(20, -109), 8), W * 2.2, { over: 0 }); } };
  F.torso = (T, s, o, back) => { F.shape([...q3(T(-29, 5), T(-30, -40), T(-19, -60.3)), ...q3(T(-19, -60.3), T(0, -66.5), T(19, -60.3)), ...q3(T(19, -60.3), T(30, -40), T(29, 5))], o.coat); if (!back) F.shape([T(-9, -63), T(9, -63), T(0, -47)], '#fbf4e8', W * .7); };
  const TR = o => o.pants || '#6d7078';
  // 앉은 다리: 가장 단순하게. 둥근 무릎 덩어리와 짧은 다리가 윤곽선 하나. 안쪽 선은 없다
  F.lap = (T, s, o) => { const h = [[20, -12], [26.5, -8], [29.2, 1], [29, 11], [26.8, 19], [25.4, 29], [25, 41], [15, 42.4], [5.2, 41], [4.8, 31], [3.7, 25.5], [0, 23.6]], P = [...h, ...h.slice(0, -1).reverse().map(p => [-p[0], p[1]])]; F.shape(spline(P.map(p => T(...p)), 6, true), TR(o)); };
  // 앉은 윗옷: 밑단이 허벅지 위에 둥글게 얹힌다
  F.sitTorso = (T, s, o) => { F.shape([...q3(T(-27.5, -13), T(-29.5, -40), T(-19, -60.3)), ...q3(T(-19, -60.3), T(0, -66.5), T(19, -60.3)), ...q3(T(19, -60.3), T(29.5, -40), T(27.5, -13)), ...q3(T(27.5, -13), T(28, -6), T(20, -5), 6), ...q3(T(20, -5), T(0, -1), T(-20, -5), 10), ...q3(T(-20, -5), T(-28, -6), T(-27.5, -13), 6)], o.coat); F.shape([T(-9, -63), T(9, -63), T(0, -47)], '#fbf4e8', W * .7); };
  // 여러 점을 지나는 둥근 띠 (옆으로 앉은 다리)
  F.tube = (T, s, pts, r0, r1, col) => { const M = spline(pts.map(p => T(...p)), 10), n = M.length - 1, L = [], Q = []; M.forEach((p, i) => { const u = M[Math.max(0, i - 1)], v = M[Math.min(n, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, R = (r0 + (r1 - r0) * i / n) * s, a = -(v[1] - u[1]) / d * R, b = (v[0] - u[0]) / d * R; L.push([p[0] + a, p[1] + b]); Q.unshift([p[0] - a, p[1] - b]); }); F.shape([...L, ...Q], col); };
  // 의자에 앉은 앞모습
  F.sit = (cx, cy, s, o) => { if (!o.noChair) cy += F.dy * s; const T = at(cx, cy, s), R = (x, y, w, h) => [T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h)];
    if (!o.noChair) { F.shape([...q3(T(-36, 7), T(-37, -66), T(-26, -68), 6), ...q3(T(26, -68), T(37, -66), T(36, 7), 6)], '#b98a5e'); for (const x of [-41, 34]) k.poly(R(x, 14, 7, 39), '#a97a4c', W * .9, .9); k.poly(R(-44, 5, 88, 12), '#c99b68', W, .92); }
    if (!o.noLegs) { for (const d of [-1, 1]) F.shape(el(T, s, d * 15.6, 46.5, 11.8, 6.2), o.shoe || SHOE, W * .9); F.lap(T, s, o); } F.sitTorso(T, s, o);
    const L = o.L || [-13, -2], R_ = o.R; F.arm(T, s, [-25, -51], o.Le || [-41, -22], L, o.arm || o.coat); if (R_ !== null) F.arm(T, s, [25, -51], o.Re || [41, -22], R_ || [13, -2], o.arm || o.coat); F.head(T, s, o); return T; };
  // 선 앞모습
  F.stand = (cx, cy, s, o) => { const T = at(cx, cy, s); const up = d => o.step === d ? 8 : 0; for (const d of [-1, 1]) F.limb(T, s, [d * 12, 2], [d * 12, 24], [d * 12, 46 - up(d)], 9, TR(o)); for (const d of [-1, 1]) F.shape(el(T, s, d * 14, 55 - up(d), 12, 6.5), o.shoe || SHOE, W * .9);
    F.torso((x, y) => T(x, y > 0 ? y + 7 : y), s, o); F.arm(T, s, [-25, -51], o.Le || [-38, -24], o.L || [-33, 0], o.arm || o.coat); F.arm(T, s, [25, -51], o.Re || [38, -24], o.R || [33, 0], o.arm || o.coat); F.head(T, s, o); return T; };
  // 선 뒷모습. skirt: 치마, baby: 포대기에 업은 아기, apron: 앞치마 끈
  F.standBack = (cx, cy, s, o) => { const T = at(cx, cy, s); for (const d of [-1, 1]) F.limb(T, s, [d * 11, 2], [d * 11, 24], [d * 11, 46], o.skirt ? 6.5 : 9, o.skirt ? SKIN : TR(o)); for (const d of [-1, 1]) F.shape(el(T, s, d * 12, 55, 11, 6.5), o.shoe || SHOE, W * .9);
    if (o.skirt) { F.shape([...q3(T(-24, -8), T(-32, 14), T(-37, 34), 8), ...q3(T(-37, 34), T(0, 41), T(37, 34), 10), ...q3(T(37, 34), T(32, 14), T(24, -8), 8)], o.skirt); for (const x of [-15, 0, 15]) k.line(T(x * .8, 4), T(x * 1.3, 33), W * .5, { a: .5, over: 0 }); }
    F.torso((x, y) => T(x, y > 0 ? y + (o.skirt ? -2 : 7) : y), s, o, 1);
    for (const d of [-1, 1]) { const h = d < 0 ? o.L || [-33, 0] : o.R || [33, 0], e = d < 0 ? o.Le || [-39, -26] : o.Re || [39, -26]; F.arm(T, s, [d * 25, -51], e, h, o.arm || o.coat); }
    if (o.apron) { k.pen([T(-26, -16), T(0, -13), T(26, -16)], W * 1.5, { over: 0 }); for (const d of [-1, 1]) { k.pen([T(d * 13, -60), T(-d * 10, -15)], W * 1.1, { over: 0 }); F.shape(q3(T(0, -14), T(d * 16, -26), T(d * 14, -10), 8), o.apron, W * .7); } }
    if (o.baby) { F.shape([...q3(T(-24, -46), T(-31, -16), T(-15, -3), 8), ...q3(T(-15, -3), T(0, 2), T(15, -3), 8), ...q3(T(15, -3), T(31, -16), T(24, -46), 8), ...q3(T(24, -46), T(0, -38), T(-24, -46), 8)], o.baby); k.pen(q3(T(-25, -30), T(0, -20), T(25, -30), 8), W * .6, { a: .6, over: 0 }); }
    F.head(T, s, o, 1);
    if (o.baby) { F.shape(el(T, s, 5, -51, 13, 12), '#6b5344', W * .9); F.shape(el(T, s, 18, -49, 2.6, 3.4), SKIN, W * .6); }
    return T; };
  // 평상에 책상다리로 앉은 모습
  F.floor = (cx, cy, s, o) => { const T = at(cx, cy, s); { const h = [[20, -10], [31, -6], [43, 4], [47.5, 13], [41, 20.5], [22, 22.5], [0, 22]]; F.shape(spline([...h, ...h.slice(0, -1).reverse().map(p => [-p[0], p[1]])].map(p => T(...p)), 6, true), TR(o)); k.pen(q3(T(-25, 21), T(-4, 17), T(15, 8), 8), W * .7, { over: 0, a: .8 }); } F.sitTorso(T, s, o); F.arm(T, s, [-25, -51], [-42, -24], o.L || [-14, -3], o.coat); F.arm(T, s, [25, -51], o.Re || [42, -24], o.R || [14, -3], o.coat); F.head(T, s, o); return T; };
  // 의자에 앉은 뒷모습 (강당 그림과 같은 모양)
  F.back = (cx, cy, s, o) => { cy += F.dy * s; const T = at(cx, cy, s), R = (x, y, w, h) => [T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h)];
    for (const d of [-1, 1]) F.shape(el(T, s, d * 15.6, 46.5, 11, 6), o.shoe || SHOE, W * .9); F.lap(T, s, o);
    F.torso(T, s, o, 1); for (const d of [-1, 1]) F.sleeve(T, s, [d * 21, -50.5], [d * 40, -34], [d * 33, -6], o.coat); F.head(T, s, o, 1);
    for (const x of [-34, 28]) k.poly(R(x, 14, 6, 39), '#a97a4c', W * .9, .9); k.poly(R(-38, 8, 76, 10), '#c99b68', W, .92); F.shape([...q3(T(-34, 6), T(-37, -38), T(-28, -40), 6), ...q3(T(28, -40), T(37, -38), T(34, 6), 6)], '#b98a5e'); return T; };
  // 휠체어 옆모습. f=1 오른쪽, -1 왼쪽을 본다. 큰 바퀴와 작은 앞바퀴, 등받이, 손잡이, 발판
  F.wheelchair = (cx, cy, s, o, f = 1) => { const T = at(cx, cy, s, f), ring = (x, y, r, w, a = 1) => { const c = T(x, y); k.pen([...ellipse(c[0], c[1], r * s, r * s, 34), ...ellipse(c[0], c[1], r * s, r * s, 34).slice(0, 3)], w, { over: 0, wob: .5, a }); }, bar = (a, b, r, c = '#9aa4ae') => F.limb(T, s, a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b, r, c, W * .8);
    bar([-31, 8], [-34, -48], 2.6); bar([-34, -46], [-48, -49], 3.4, '#4a525c');                      // 등받이 기둥, 손잡이
    F.shape([T(-31, 6), T(-25, 6), T(-27, -44), T(-34, -44)], '#4f7186', W * .9);                       // 등받이 천
    bar([-30, 13], [32, 13], 3.2, '#4f7186'); bar([32, 13], [46, 48], 2.2); bar([38, 52], [64, 52], 2.4, '#4a525c'); F.shape(el(T, s, 50, 45, 13, 6.5), o.shoe || SHOE, W * .9);                                // 앉는 자리
    F.tube(T, s, [[-16, 1], [6, 0], [26, 0], [36, 5], [41, 17], [44, 29], [46, 41]], 11, 7.5, TR(o)); F.sitTorso(at(cx, cy, s), s, o);
    { const c = T(30, 53); F.shape(ellipse(c[0], c[1], 8.5 * s, 8.5 * s, 26), '#69737e', W); k.wash(ellipse(c[0], c[1], 3 * s, 3 * s, 14), '#e8ebee', .9, { j: 1, edge: 0 }); bar([30, 12], [30, 44], 2.2); }
    const w = [-12, 32], R0 = 29, C = T(...w);                                                             // 큰 바퀴
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .2; k.line([C[0], C[1]], [C[0] + Math.cos(a) * R0 * .84 * s, C[1] + Math.sin(a) * R0 * .84 * s], W * .42, { over: 0, a: .6 }); }
    ring(...w, R0, W * 2.7); ring(...w, R0 - 5, W * .8, .9); F.shape(ellipse(C[0], C[1], 4.6 * s, 4.6 * s, 20), '#c3c9cf', W * .8);
    bar([-28, -17], [20, -17], 3.2, '#4a525c'); bar([18, -14], [20, 6], 2);                              // 팔걸이
    F.arm(T, s, [-25, -51], [-38, -33], [-15, -21], o.arm || o.coat); F.arm(T, s, [24, -51], o.nearE || [38, -33], o.near || [14, -21], o.arm || o.coat); F.head(at(cx, cy, s), s, { ...o, look: (o.look ?? 1) * f }); return T; };
  return F; };
