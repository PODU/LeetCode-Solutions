// d1+d2 <= T - T/lcm(r1,r2). O(log maxT)
/**
 * @param {number[]} d
 * @param {number[]} r
 * @return {number}
 */
var minimumTime = function (d, r) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const l = r[0] / gcd(r[0], r[1]) * r[1];
  const ok = T => {
    const a = T - Math.floor(T / r[0]);
    const b = T - Math.floor(T / r[1]);
    const u = T - Math.floor(T / l);
    return d[0] <= a && d[1] <= b && d[0] + d[1] <= u;
  };
  let lo = 1, hi = 8e9;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (ok(mid)) hi = mid; else lo = mid + 1;
  }
  return lo;
};
