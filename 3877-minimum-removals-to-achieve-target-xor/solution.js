// removing set R must satisfy XOR(R) = XOR(all) ^ target; 0/1 knapsack over
// the 2^14 XOR space for the minimum |R|. O(n * 2^14)
/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var minRemovals = function (nums, target) {
  const SZ = 1 << 14;
  const INF = 1e9;
  let dp = new Float64Array(SZ).fill(INF);
  dp[0] = 0;
  let T = 0;
  for (const v of nums) T ^= v;
  for (const v of nums) {
    const nx = dp.slice();
    for (let x = 0; x < SZ; x++) {
      if (dp[x] < INF) {
        const y = x ^ v;
        if (dp[x] + 1 < nx[y]) nx[y] = dp[x] + 1;
      }
    }
    dp = nx;
  }
  const need = T ^ target;
  return dp[need] >= INF ? -1 : dp[need];
};
