/**
 * @param {number[]} nums
 * @param {number} x
 * @return {number}
 */
var minOperations = function(nums, x) {
    const n = nums.length;
    let total = 0;
    for (const v of nums) total += v;
    const target = total - x;
    if (target < 0) return -1;
    if (target === 0) return n;
    let l = 0, sum = 0, best = -1;
    for (let r = 0; r < n; r++) {
        sum += nums[r];
        while (sum > target) sum -= nums[l++];
        if (sum === target) best = Math.max(best, r - l + 1);
    }
    return best === -1 ? -1 : n - best;
};
