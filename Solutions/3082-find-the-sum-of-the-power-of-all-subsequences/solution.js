// answer = sum over subsequences S of nums of (#subsequences of S summing to k)
// A fixed subset T with sum k is counted once for every S that contains it, i.e.
// 2^(n-|T|) times. So answer = sum over subsets T (sum k) of 2^(n-|T|). DP: each
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumOfPower = function (nums, k) {
  const MOD = 1000000007;
  const dp = new Array(k + 1).fill(0);
  dp[0] = 1;
  for (const v of nums) {
    for (let s = k; s >= 0; s--) {
      let val = (dp[s] * 2) % MOD;
      if (s >= v) val = (val + dp[s - v]) % MOD;
      dp[s] = val;
    }
  }
  return dp[k];
};
