/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// sort. In an optimal solution some prefix goes up (+k) and the
var smallestRangeII = function(nums, k) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    let best = nums[n - 1] - nums[0]; // all shifted the same direction

    for (let i = 0; i + 1 < n; i++) {
        const hi = Math.max(nums[n - 1] - k, nums[i] + k);
        const lo = Math.min(nums[0] + k, nums[i + 1] - k);
        best = Math.min(best, hi - lo);
    }
    return best;
};
