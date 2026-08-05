// dp[j] = minimum cost to reach step j. From step i you jump to j = i+1, i+2, i+3 paying costs[j] + (j-i)^2 (step j's
// answer dp[n]. O(n)
/**
 * @param {number} n
 * @param {number[]} costs
 * @return {number}
 */
var climbStairs = function (n, costs) {
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let j = 1; j <= n; j++) {
    const cj = costs[j - 1];
    for (let d = 1; d <= 3; d++) {
      const i = j - d;
      if (i < 0) break;
      const cand = dp[i] + cj + d * d;
      if (cand < dp[j]) dp[j] = cand;
    }
  }
  return dp[n];
};
