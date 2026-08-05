// DP over houses: dp[i+1] = max of skipping house i, or taking any offer ending at
// i (dp[start] + gold). O(n + offers)
/**
 * @param {number} n
 * @param {number[][]} offers
 * @return {number}
 */
var maximizeTheProfit = function (n, offers) {
  const byEnd = Array.from({ length: n }, () => []);
  for (const [s, e, g] of offers) byEnd[e].push([s, g]);
  const dp = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    dp[i + 1] = dp[i];
    for (const [s, g] of byEnd[i]) if (dp[s] + g > dp[i + 1]) dp[i + 1] = dp[s] + g;
  }
  return dp[n];
};
