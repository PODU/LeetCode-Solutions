/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var lengthOfLongestSubsequence = function (nums, target) {
  const dp = new Array(target + 1).fill(-1);
  dp[0] = 0;
  for (const x of nums) {
    for (let s = target; s >= x; s--) {
      if (dp[s - x] !== -1 && dp[s - x] + 1 > dp[s]) dp[s] = dp[s - x] + 1;
    }
  }
  return dp[target];
};
