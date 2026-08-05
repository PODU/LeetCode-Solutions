/**
 * @param {number[]} nums
 * @return {boolean}
 */
var validPartition = function(nums) {
    const n = nums.length;
    const dp = new Array(n + 1).fill(false);
    dp[0] = true;
    for (let i = 2; i <= n; i++) {
        if (dp[i - 2] && nums[i - 1] === nums[i - 2]) dp[i] = true;
        if (!dp[i] && i >= 3 && dp[i - 3]) {
            const a = nums[i - 3], b = nums[i - 2], c = nums[i - 1];
            if ((a === b && b === c) || (b === a + 1 && c === b + 1)) dp[i] = true;
        }
    }
    return dp[n];
};
