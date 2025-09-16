export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const nearlyEqual = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;
export const sign = (v) => (v < 0 ? -1 : v > 0 ? 1 : 0);
export const vec2 = (x = 0, y = 0) => ({ x, y });
export const add2 = (a, b) => ({ x: a.x + b.x, y: a.y + b.y });
export const sub2 = (a, b) => ({ x: a.x - b.x, y: a.y - b.y });
export const mul2 = (a, s) => ({ x: a.x * s, y: a.y * s });
export const dot2 = (a, b) => a.x * b.x + a.y * b.y;
export const len2 = (a) => Math.hypot(a.x, a.y);
export const norm2 = (a) => { const l = len2(a) || 1; return { x: a.x / l, y: a.y / l }; };
export const rect = (x, y, w, h) => ({ x, y, w, h });
export const intersects = (A, B) => A.x < B.x + B.w && A.x + A.w > B.x && A.y < B.y + B.h && A.y + A.h > B.y;
export const contains = (A, x, y) => x >= A.x && x < A.x + A.w && y >= A.y && y < A.y + A.h;

