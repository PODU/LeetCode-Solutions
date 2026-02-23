// A horizontal trapezoid is formed by choosing two points on one horizontal line and two on a different
// horizontal line -- the two horizontal segments are the parallel sides. For each y level with m points
// levels = (T^2 - sum of squares)/2 where T = sum of C(m,2). Use BigInt to stay exact, then take the
// result modulo 1e9+7. O(#points)
/**
 * @param {number[][]} points
 * @return {number}
 */
var countTrapezoids = function (points) {
  const MOD = 1000000007n;
  const byY = new Map();
  for (const [x, y] of points) byY.set(y, (byY.get(y) || 0) + 1);
  let T = 0n, Q = 0n;
  for (const m of byY.values()) {
    const seg = BigInt(m) * BigInt(m - 1) / 2n; // C(m,2)
    T += seg;
    Q += seg * seg;
  }
  const ans = ((T * T - Q) / 2n) % MOD;
  return Number(ans);
};
