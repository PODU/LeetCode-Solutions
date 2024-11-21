/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maximumSubarraySum = function(nums, k) {
    const freq = new Map();
    let sum = 0, best = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        freq.set(nums[i], (freq.get(nums[i]) || 0) + 1);
        if (i >= k) {
            const out = nums[i - k];
            sum -= out;
            const f = freq.get(out) - 1;
            if (f === 0) freq.delete(out); else freq.set(out, f);
        }
        if (i >= k - 1 && freq.size === k) best = Math.max(best, sum);
    }
    return best;
};
