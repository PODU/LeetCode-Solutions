/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number}
 */
var combinationSum4 = function(nums, target) {
  const dp = new Array(target + 1).fill(0);
  dp[0] = 1;
  for (let t = 1; t <= target; t++) {
    let ways = 0;
    for (let i = 0; i < nums.length; i++) {
      const num = nums[i];
      if (num <= t) ways += dp[t - num];
    }
    dp[t] = ways;
  }
  return dp[target];
};
