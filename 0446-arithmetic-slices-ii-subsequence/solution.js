/**
 * @param {number[]} nums
 * @return {number}
 */
var numberOfArithmeticSlices = function(nums) {
    const n = nums.length;
    const dp = new Array(n);
    for (let i = 0; i < n; i++) dp[i] = new Map();

    let total = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            const diff = nums[i] - nums[j]; // fits safely within 2^53
            const cnt = dp[j].get(diff) || 0;
            total += cnt;
            dp[i].set(diff, (dp[i].get(diff) || 0) + cnt + 1);
        }
    }
    return total;
};
