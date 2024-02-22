/**
 * @param {number[]} nums
 * @param {number[]} multipliers
 * @return {number}
 */
var maximumScore = function(nums, multipliers) {
    const n = nums.length, m = multipliers.length;
    let dp = new Float64Array(m + 1); // dp for i = m (all zeros)
    for (let i = m - 1; i >= 0; i--) {
        const ndp = new Float64Array(m + 1);
        const mult = multipliers[i];
        for (let left = 0; left <= i; left++) {
            const right = n - 1 - (i - left);
            const takeLeft = mult * nums[left] + dp[left + 1];
            const takeRight = mult * nums[right] + dp[left];
            ndp[left] = Math.max(takeLeft, takeRight);
        }
        dp = ndp;
    }
    return dp[0];
};
