/**
 * @param {number[]} nums
 * @return {boolean}
 */
var predictTheWinner = function(nums) {
  const n = nums.length;
  const dp = nums.slice();
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      // nums[i] - dp[i+1][j]  (previous row value at j)
      // nums[j] - dp[i][j-1]  (already-updated value at j-1)
      dp[j] = Math.max(nums[i] - dp[j], nums[j] - dp[j - 1]);
    }
  }
  return dp[n - 1] >= 0;
};
