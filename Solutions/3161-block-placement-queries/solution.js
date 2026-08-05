// obstacles on a line; a block of size sz fits in [0,x] iff some free interval
// there is >= sz. Maintain three segment trees over positions: max present
// obstacle (predecessor), min present obstacle (successor), and per-obstacle gap
// sets gap[x]=x-prev and fixes the next obstacle's gap. A type-2 query is feasible
// iff max(gap over [1..x], x - lastObstacle<=x) >= sz. O((q + x) log x)
/**
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var getResults = function (queries) {
  let MAX = 0;
  for (const q of queries) MAX = Math.max(MAX, q[1]);
  let SZ = 1; while (SZ < MAX + 1) SZ <<= 1;
  const NEG = -1, INF = 1e9;
  const maxP = new Array(2 * SZ).fill(NEG);
  const minP = new Array(2 * SZ).fill(INF);
  const gap = new Array(2 * SZ).fill(0);
  const setMaxP = (i, v) => { i += SZ; maxP[i] = v; for (i >>= 1; i >= 1; i >>= 1) maxP[i] = Math.max(maxP[2 * i], maxP[2 * i + 1]); };
  const setMinP = (i, v) => { i += SZ; minP[i] = v; for (i >>= 1; i >= 1; i >>= 1) minP[i] = Math.min(minP[2 * i], minP[2 * i + 1]); };
  const setGap = (i, v) => { i += SZ; gap[i] = v; for (i >>= 1; i >= 1; i >>= 1) gap[i] = Math.max(gap[2 * i], gap[2 * i + 1]); };
  const qMaxP = (l, r) => { let res = NEG; l += SZ; r += SZ + 1; while (l < r) { if (l & 1) res = Math.max(res, maxP[l++]); if (r & 1) res = Math.max(res, maxP[--r]); l >>= 1; r >>= 1; } return res; };
  const qMinP = (l, r) => { let res = INF; l += SZ; r += SZ + 1; while (l < r) { if (l & 1) res = Math.min(res, minP[l++]); if (r & 1) res = Math.min(res, minP[--r]); l >>= 1; r >>= 1; } return res; };
  const qGap = (l, r) => { let res = 0; l += SZ; r += SZ + 1; while (l < r) { if (l & 1) res = Math.max(res, gap[l++]); if (r & 1) res = Math.max(res, gap[--r]); l >>= 1; r >>= 1; } return res; };
  const res = [];
  for (const q of queries) {
    if (q[0] === 1) {
      const x = q[1];
      let prev = qMaxP(1, x - 1); if (prev === NEG) prev = 0;
      const next = qMinP(x + 1, MAX);
      setMaxP(x, x); setMinP(x, x); setGap(x, x - prev);
      if (next !== INF) setGap(next, next - x);
    } else {
      const x = q[1], sz = q[2];
      let L = qMaxP(1, x); if (L === NEG) L = 0;
      const free = x - L;
      const mg = qGap(1, x);
      res.push(Math.max(free, mg) >= sz);
    }
  }
  return res;
};
