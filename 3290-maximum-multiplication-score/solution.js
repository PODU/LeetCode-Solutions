// choose 4 increasing indices in b to pair with a[0..3], maximizing sum a[t]*b[i_t]
// DP over b: dp[t] = best score having placed the first t coefficients at earlier indices
/**
 * @param {number[]} a
 * @param {number[]} b
 * @return {number}
 */
var maxScore = function (a, b) {
  const NEG = -Infinity;
  const dp = [0, NEG, NEG, NEG, NEG];
  for (let i = 0; i < b.length; i++) {
    const x = b[i];
    for (let t = 4; t >= 1; t--) {
      if (dp[t - 1] !== NEG) {
        const cand = dp[t - 1] + a[t - 1] * x;
        if (cand > dp[t]) dp[t] = cand;
      }
    }
  }
  return dp[4];
};
