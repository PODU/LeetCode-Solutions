// breaking the j-th lock (0-indexed) uses factor x = 1 + j*k, costing ceil(strength / x) minutes
// the total depends only on the order locks are broken, so bitmask DP: dp[mask] = min time to break
/**
 * @param {number[]} strength
 * @param {number} k
 * @return {number}
 */
var findMinimumTime = function (strength, k) {
  const n = strength.length;
  const full = (1 << n) - 1;
  const dp = new Array(1 << n).fill(Infinity);
  dp[0] = 0;
  for (let mask = 0; mask <= full; mask++) {
    if (dp[mask] === Infinity) continue;
    let c = 0; for (let m = mask; m; m >>= 1) c += m & 1;
    const x = 1 + c * k;
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) continue;
      const t = dp[mask] + Math.ceil(strength[i] / x);
      const nm = mask | (1 << i);
      if (t < dp[nm]) dp[nm] = t;
    }
  }
  return dp[full];
};
