/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSubarraySumCircular = function(nums) {
    let total = 0;
    let maxEnd = 0, maxBest = -Infinity;
    let minEnd = 0, minBest = Infinity;

    for (const v of nums) {
        total += v;
        maxEnd = Math.max(v, maxEnd + v);
        maxBest = Math.max(maxBest, maxEnd);
        minEnd = Math.min(v, minEnd + v);
        minBest = Math.min(minBest, minEnd);
    }

    if (maxBest < 0) return maxBest; // all negative: wrap would be empty
    return Math.max(maxBest, total - minBest);
};
