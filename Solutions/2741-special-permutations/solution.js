// any unused, divisibility-compatible next. O(2^n * n^2)
/**
 * @param {number[]} nums
 * @return {number}
 */
var specialPerm = function (nums) {
  const MOD = 1000000007;
  const n = nums.length;
  const compat = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++)
      if (i !== j && (nums[i] % nums[j] === 0 || nums[j] % nums[i] === 0)) compat[i][j] = true;

  const dp = Array.from({ length: 1 << n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) dp[1 << i][i] = 1;
  for (let mask = 1; mask < (1 << n); mask++) {
    for (let last = 0; last < n; last++) {
      const v = dp[mask][last];
      if (v === 0 || !(mask & (1 << last))) continue;
      for (let nxt = 0; nxt < n; nxt++) {
        if ((mask & (1 << nxt)) || !compat[last][nxt]) continue;
        const nm = mask | (1 << nxt);
        dp[nm][nxt] = (dp[nm][nxt] + v) % MOD;
      }
    }
  }
  const full = (1 << n) - 1;
  let ans = 0;
  for (let i = 0; i < n; i++) ans = (ans + dp[full][i]) % MOD;
  return ans;
};
