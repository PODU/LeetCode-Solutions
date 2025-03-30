// dp[parity] = best score ending on a value of that parity. Extend from same parity
// free, or opposite parity minus x. O(n)
/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var maxScore = function (nums, x) {
  const dp = [-Infinity, -Infinity];
  dp[nums[0] % 2] = nums[0];
  for (let i = 1; i < nums.length; i++) {
    const p = nums[i] % 2;
    const gain = Math.max(dp[p], dp[1 - p] - x) + nums[i];
    if (gain > dp[p]) dp[p] = gain;
  }
  return Math.max(dp[0], dp[1]);
};
