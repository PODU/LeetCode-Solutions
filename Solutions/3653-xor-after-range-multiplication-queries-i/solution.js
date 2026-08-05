// small constraints (n, q <= 1000): apply each query directly, multiplying nums[idx] by v (mod 1e9+7)
/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number}
 */
var xorAfterQueries = function (nums, queries) {
  const MOD = 1000000007;
  for (const [l, r, k, v] of queries) {
    for (let idx = l; idx <= r; idx += k) nums[idx] = (nums[idx] * v) % MOD;
  }
  let x = 0;
  for (const val of nums) x ^= val;
  return x >>> 0;
};
