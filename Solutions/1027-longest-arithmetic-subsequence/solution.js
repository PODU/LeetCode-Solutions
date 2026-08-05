/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithSeqLength = function(nums) {
    const n = nums.length;
    const dp = Array.from({ length: n }, () => new Map());
    let best = 2;

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            const d = nums[i] - nums[j];
            const len = (dp[j].get(d) || 1) + 1;
            if (len > (dp[i].get(d) || 0)) dp[i].set(d, len);
            if (len > best) best = len;
        }
    }
    return best;
};
