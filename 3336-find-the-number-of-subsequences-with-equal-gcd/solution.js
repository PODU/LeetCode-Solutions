// empty subsequence. Adding value v to a subsequence updates its gcd to gcd(g, v) (with
// gcd(0, v) = v). At the end sum dp[g][g] for g >= 1 (both subsequences non-empty with equal
// GCD). O(n * maxVal^2)
/**
 * @param {number[]} nums
 * @return {number}
 */
var subsequencePairCount = function (nums) {
  const MOD = 1000000007;
  let maxV = 0;
  for (const v of nums) if (v > maxV) maxV = v;
  const gtab = new Int32Array((maxV + 1) * (maxV + 1));
  const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
  for (let a = 0; a <= maxV; a++) for (let b = 0; b <= maxV; b++) gtab[a * (maxV + 1) + b] = a === 0 ? b : (b === 0 ? a : gcd(a, b));
  const W = maxV + 1;
  // dp[g1*W + g2]
  let dp = new Float64Array(W * W);
  dp[0] = 1; // both empty
  for (const v of nums) {
    const nd = dp.slice();
    for (let g1 = 0; g1 <= maxV; g1++) {
      const row = g1 * W;
      for (let g2 = 0; g2 <= maxV; g2++) {
        const cur = dp[row + g2];
        if (cur === 0) continue;
        const ng1 = gtab[g1 * W + v];
        let idx = ng1 * W + g2;
        let t = nd[idx] + cur; if (t >= MOD) t -= MOD; nd[idx] = t;
        const ng2 = gtab[g2 * W + v];
        idx = g1 * W + ng2;
        t = nd[idx] + cur; if (t >= MOD) t -= MOD; nd[idx] = t;
      }
    }
    dp = nd;
  }
  let ans = 0;
  for (let g = 1; g <= maxV; g++) { ans = (ans + dp[g * W + g]) % MOD; }
  return ans;
};
