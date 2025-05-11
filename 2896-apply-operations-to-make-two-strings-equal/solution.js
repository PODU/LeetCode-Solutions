// costs min(x, adjacent-chain b-a); arbitrary pair costs x. DP with doubled costs
// dp[m]/2. O(m)
/**
 * @param {string} s1
 * @param {string} s2
 * @param {number} x
 * @return {number}
 */
var minOperations = function (s1, s2, x) {
  const d = [];
  for (let i = 0; i < s1.length; i++) if (s1[i] !== s2[i]) d.push(i);
  const m = d.length;
  if (m % 2 === 1) return -1;
  if (m === 0) return 0;
  const dp = new Array(m + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 1; i <= m; i++) {
    dp[i] = dp[i - 1] + x; // pay half of an arbitrary pair (doubled: x)
    if (i >= 2) dp[i] = Math.min(dp[i], dp[i - 2] + 2 * (d[i - 1] - d[i - 2]));
  }
  return dp[m] / 2;
};
