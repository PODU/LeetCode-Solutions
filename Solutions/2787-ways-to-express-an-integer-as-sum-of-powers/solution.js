// 0/1 knapsack over items base^x (unique bases); dp[s] = #ways to sum to s. O(n^1.something)
/**
 * @param {number} n
 * @param {number} x
 * @return {number}
 */
var numberOfWays = function (n, x) {
  const MOD = 1000000007;
  const dp = new Array(n + 1).fill(0);
  dp[0] = 1;
  for (let base = 1; base ** x <= n; base++) {
    const p = base ** x;
    for (let s = n; s >= p; s--) dp[s] = (dp[s] + dp[s - p]) % MOD;
  }
  return dp[n];
};
