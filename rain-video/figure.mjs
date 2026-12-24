// 사람: 모두의 복지관 안의 캐릭터(강당 선생님, 라디오 사랑방 이웃)와 같은 비율.
// 단위: 엉덩이가 (0,0), 어깨 -60, 머리 중심 -92(반지름 24), 발바닥 60. s 배로 키워 (cx, y) 에 놓는다.
import { ellipse, spline } from './engine.mjs';
const SKIN = '#f4d6bc', SHOE = '#5a4c44', q3 = (a, b, c, n = 12) => [...Array(n + 1)].map((_, i) => { const t = i / n, u = 1 - t; return [a[0] * u * u + 2 * b[0] * u * t + c[0] * t * t, a[1] * u * u + 2 * b[1] * u * t + c[1] * t * t]; });
export const makeFig = (k, W) => {
  const at = (cx, cy, s, f = 1) => (x, y) => [cx + x * s * f, cy + y * s];
  const F = { at };
  F.shape = (P, c, w = W, a = .9) => { k.knock(P); if (c) k.wash(P, c, a, { j: 2.5, edge: .25 }); if (w) { let L = [P[0]], d = 0, per = 0; for (let i = 1; i < P.length; i++) per += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); const st = Math.max(2, Math.min(14, per / 30)); for (let i = 1; i < P.length; i++) { d += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d > st) { L.push(P[i]); d = 0; } } k.pen([...L, L[0], L[1]], w, { wob: .8, over: 1, smooth: false }); } };
  const el = (T, s, x, y, a, b, n = 40) => { const c = T(x, y); return ellipse(c[0], c[1], a * s, b * s, n); };
  // 둥근 끝의 띠: 팔, 다리
  F.limb = (T, s, a, b, c, r, col, w = W) => { const M = q3(T(...a), T(...b), T(...c), 16), R = r * s, L = [], Q = []; M.forEach((p, i) => { const u = M[Math.max(0, i - 1)], v = M[Math.min(M.length - 1, i + 1)], d = Math.hypot(v[0] - u[0], v[1] - u[1]) || 1, n = [-(v[1] - u[1]) / d, (v[0] - u[0]) / d]; L.push([p[0] + n[0] * R, p[1] + n[1] * R]); Q.unshift([p[0] - n[0] * R, p[1] - n[1] * R]); });
    const capEnd = (p, from) => { const a0 = Math.atan2(from[1] - p[1], from[0] - p[0]); return [...Array(9)].map((_, i) => [p[0] + Math.cos(a0 - i / 8 * Math.PI) * R, p[1] + Math.sin(a0 - i / 8 * Math.PI) * R]); };
    F.shape([...L, ...capEnd(M[M.length - 1], L[L.length - 1]), ...Q, ...capEnd(M[0], Q[Q.length - 1])], col, w); };
  F.arm = (T, s, sh, el_, h, col) => { F.shape(el(T, s, h[0], h[1], 7.4, 7.4), SKIN, W * .8); F.limb(T, s, sh, el_, h2(el_, h), 7, col); };
  const h2 = (e, h) => { const d = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1; return [h[0] - (h[0] - e[0]) / d * 7, h[1] - (h[1] - e[1]) / d * 7]; };
  // 머리: 얼굴은 눈웃음, 볼, 입. look 은 고개를 돌린 쪽(-1..1)
  F.head = (T, s, o, back) => { const g = (o.look || 0) * 5, H = o.hair || '#d9d5cf', E = (x, y, a, b) => el(T, s, x, y, a, b);
    F.shape([T(-7, -74), T(7, -74), T(7, -58), T(-7, -58)], SKIN, W * .7);
    const curls = [[-23, -80, 7], [-26, -91, 8.5], [-22, -103, 9.5], [-12, -113, 10.5], [1, -117, 11], [14, -113, 10.5], [23, -103, 9.5], [26, -91, 8.5], [23, -80, 7]];
    if (o.type === 'bob') F.shape([...q3(T(-27, -96), T(-30, -72), T(-21, -65)), ...q3(T(21, -65), T(30, -72), T(27, -96))], H);
    if (o.type === 'bun') F.shape(E(0, -123, 10.5, 9.5), H);
    if (back) { for (const d of [-1, 1]) F.shape(E(d * 24, -90, 4.5, 6), SKIN, W * .7);
      if (o.type === 'curl') { for (const [x, y, r] of [...curls, [-15, -72, 8], [0, -69, 8.5], [15, -72, 8]]) F.shape(E(x, y, r, r), H, W * .8); F.shape(E(0, -92, 18, 18), H, W * .6); } else F.shape(E(0, -93, 24.5, 24), H); }
    else { if (o.type === 'short') for (const d of [-1, 1]) F.shape(E(d * 24, -90, 4.5, 6), SKIN, W * .7);
      F.shape(E(0, -92, 24, 24), SKIN);
      if (o.type === 'curl') for (const [x, y, r] of curls) F.shape(E(x, y, r, r), H, W * .8);
      else if (o.type === 'bob') F.shape([...q3(T(-25, -90), T(-27, -121), T(0, -120)), ...q3(T(0, -120), T(27, -121), T(25, -90)), ...q3(T(25, -90), T(20, -106), T(6, -108)), ...q3(T(6, -108), T(-8, -101), T(-25, -90))], H);
      else F.shape([...q3(T(-25, -94), T(-26, -120), T(0, -119)), ...q3(T(0, -119), T(26, -120), T(25, -94)), ...q3(T(25, -94), T(16, -107), T(0, -107)), ...q3(T(0, -107), T(-16, -107), T(-25, -94))], H);
      for (const d of [-1, 1]) { k.wash(E(d * 14 + g, -82, 4.6, 4), '#f2a9a0', .75, { j: 1, edge: 0 }); k.pen(q3(T(d * 9 - 4 + g, -90), T(d * 9 + g, -96), T(d * 9 + 4 + g, -90), 6), W * 1.05, { over: 0, wob: .4 }); }
      k.pen(q3(T(-6 + g, -80), T(g, -73), T(6 + g, -80), 6), W * .95, { over: 0, wob: .4 });
      if (o.glasses) { for (const d of [-1, 1]) k.pen(E(d * 9 + g, -91, 7, 6.6), W * .7, { over: 1, wob: .5 }); k.line(T(-2 + g, -91), T(2 + g, -91), W * .7, { over: 0 }); } }
    if (o.cap) { const v = (o.look || 1) < 0 ? -1 : 1; if (!back) F.shape([...q3(T(v * 8, -106), T(v * 34, -112), T(v * 37, -103)), ...q3(T(v * 37, -103), T(v * 24, -99), T(v * 8, -101))], o.cap); F.shape([...q3(T(-26, -101), T(-27, -124), T(0, -123)), ...q3(T(0, -123), T(27, -124), T(26, -101)), ...q3(T(26, -101), T(0, -106), T(-26, -101))], o.cap); }
    if (o.straw) { F.shape(E(0, -105, 42, 9), '#e6c67c'); F.shape([...q3(T(-21, -106), T(-20, -130), T(0, -129)), ...q3(T(0, -129), T(20, -130), T(21, -106)), ...q3(T(21, -106), T(0, -100), T(-21, -106))], '#e6c67c'); k.pen(q3(T(-20, -109), T(0, -103), T(20, -109), 8), W * 2.2, { over: 0 }); } };
  F.torso = (T, s, o, back) => { F.shape([...q3(T(-29, 5), T(-34, -46), T(-21, -60)), ...q3(T(-21, -60), T(0, -67), T(21, -60)), ...q3(T(21, -60), T(34, -46), T(29, 5))], o.coat); if (!back) F.shape([T(-9, -63), T(9, -63), T(0, -47)], '#fbf4e8', W * .7); };
  const TR = o => o.pants || '#6d7078', shoes = (T, s, o, y = 56) => { for (const d of [-1, 1]) F.shape(el(T, s, d * 15, y, 12, 6.5), o.shoe || SHOE, W * .9); };
  // 의자에 앉은 앞모습
  F.sit = (cx, cy, s, o) => { const T = at(cx, cy, s), R = (x, y, w, h) => [T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h)];
    if (!o.noChair) { F.shape([...q3(T(-36, 0), T(-37, -66), T(-26, -68), 6), ...q3(T(26, -68), T(37, -66), T(36, 0), 6)], '#b98a5e'); for (const x of [-39, 32]) k.poly(R(x, 8, 7, 54), '#a97a4c', W * .9, .9); k.poly(R(-43, -3, 86, 12), '#c99b68', W, .92); }
    for (const d of [-1, 1]) F.limb(T, s, [d * 14, 12], [d * 15, 32], [d * 15, 48], 8.5, TR(o)); shoes(T, s, o);
    for (const d of [-1, 1]) F.shape(el(T, s, d * 14, 6, 16, 11), TR(o)); F.torso(T, s, o);
    const L = o.L || [-13, -2], R_ = o.R; F.arm(T, s, [-25, -51], o.Le || [-41, -22], L, o.arm || o.coat); if (R_ !== null) F.arm(T, s, [25, -51], o.Re || [41, -22], R_ || [13, -2], o.arm || o.coat); F.head(T, s, o); return T; };
  // 선 앞모습
  F.stand = (cx, cy, s, o) => { const T = at(cx, cy, s); for (const d of [-1, 1]) F.limb(T, s, [d * 12, 2], [d * 12, 24], [d * 12, 46], 9, TR(o)); for (const d of [-1, 1]) F.shape(el(T, s, d * 14, 55, 12, 6.5), o.shoe || SHOE, W * .9);
    F.torso((x, y) => T(x, y > 0 ? y + 7 : y), s, o); F.arm(T, s, [-25, -51], o.Le || [-38, -24], o.L || [-33, 0], o.arm || o.coat); F.arm(T, s, [25, -51], o.Re || [38, -24], o.R || [33, 0], o.arm || o.coat); F.head(T, s, o); return T; };
  // 평상에 책상다리로 앉은 모습
  F.floor = (cx, cy, s, o) => { const T = at(cx, cy, s); F.torso(T, s, o); for (const d of [1, -1]) F.limb(T, s, [d * 24, 2], [d * 44, 12], [-d * 6, 15], 9, TR(o)); F.arm(T, s, [-25, -51], [-42, -24], o.L || [-14, -3], o.coat); F.arm(T, s, [25, -51], o.Re || [42, -24], o.R || [14, -3], o.coat); F.head(T, s, o); return T; };
  // 의자에 앉은 뒷모습 (강당 그림과 같은 모양)
  F.back = (cx, cy, s, o) => { const T = at(cx, cy, s), R = (x, y, w, h) => [T(x, y), T(x + w, y), T(x + w, y + h), T(x, y + h)];
    for (const d of [-1, 1]) F.limb(T, s, [d * 13, 10], [d * 13, 30], [d * 13, 46], 8, TR(o)); for (const d of [-1, 1]) F.shape(el(T, s, d * 13, 55, 10, 6), o.shoe || SHOE, W * .9);
    F.torso(T, s, o, 1); for (const d of [-1, 1]) F.limb(T, s, [d * 25, -50], [d * 39, -30], [d * 34, -8], 7, o.coat); F.head(T, s, o, 1);
    for (const x of [-34, 28]) k.poly(R(x, 14, 6, 48), '#a97a4c', W * .9, .9); k.poly(R(-38, 8, 76, 10), '#c99b68', W, .92); F.shape([...q3(T(-34, 6), T(-37, -38), T(-28, -40), 6), ...q3(T(28, -40), T(37, -38), T(34, 6), 6)], '#b98a5e'); return T; };
  // 휠체어 옆모습. f=1 오른쪽, -1 왼쪽을 본다. 큰 바퀴와 작은 앞바퀴, 등받이, 손잡이, 발판
  F.wheelchair = (cx, cy, s, o, f = 1) => { const T = at(cx, cy, s, f), ring = (x, y, r, w, a = 1) => { const c = T(x, y); k.pen([...ellipse(c[0], c[1], r * s, r * s, 34), ...ellipse(c[0], c[1], r * s, r * s, 34).slice(0, 3)], w, { over: 0, wob: .5, a }); }, bar = (a, b, r, c = '#9aa4ae') => F.limb(T, s, a, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], b, r, c, W * .8);
    bar([-31, 8], [-34, -48], 2.6); bar([-34, -46], [-48, -49], 3.4, '#4a525c');                      // 등받이 기둥, 손잡이
    F.shape([T(-31, 6), T(-25, 6), T(-27, -44), T(-34, -44)], '#4f7186', W * .9);                       // 등받이 천
    F.torso(at(cx, cy, s), s, o); bar([-30, 9], [34, 9], 3.2, '#4f7186');                                // 앉는 자리
    F.limb(T, s, [-6, 1], [18, -3], [36, 4], 10, TR(o)); F.limb(T, s, [35, 5], [40, 22], [42, 38], 8.5, TR(o));   // 허벅지, 종아리
    bar([32, 10], [46, 48], 2.2); F.shape(el(T, s, 49, 44, 13, 6.5), o.shoe || SHOE, W * .9); bar([38, 52], [64, 52], 2.4, '#4a525c'); // 발판
    { const c = T(30, 53); F.shape(ellipse(c[0], c[1], 8.5 * s, 8.5 * s, 26), '#69737e', W); k.wash(ellipse(c[0], c[1], 3 * s, 3 * s, 14), '#e8ebee', .9, { j: 1, edge: 0 }); bar([30, 12], [30, 44], 2.2); }
    const w = [-10, 28], R0 = 33, C = T(...w);                                                             // 큰 바퀴
    for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + .2; k.line([C[0], C[1]], [C[0] + Math.cos(a) * R0 * .84 * s, C[1] + Math.sin(a) * R0 * .84 * s], W * .42, { over: 0, a: .6 }); }
    ring(...w, R0, W * 2.7); ring(...w, R0 - 5, W * .8, .9); F.shape(ellipse(C[0], C[1], 4.6 * s, 4.6 * s, 20), '#c3c9cf', W * .8);
    bar([-28, -17], [20, -17], 3.2, '#4a525c'); bar([18, -14], [20, 6], 2);                              // 팔걸이
    F.arm(T, s, [-25, -51], [-41, -28], [-15, -21], o.arm || o.coat); F.arm(T, s, [24, -51], o.nearE || [40, -28], o.near || [14, -21], o.arm || o.coat); F.head(at(cx, cy, s), s, { ...o, look: (o.look ?? 1) * f }); return T; };
  return F; };
