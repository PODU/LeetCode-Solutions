/**
 * @param {number[]} nums
 * @return {number}
 */
// the array is sorted, so binary search the boundaries: the count of negatives is the
var maximumCount = function(nums) {
    const n = nums.length;
    let lo = 0, hi = n;
    while (lo < hi) { const m = (lo + hi) >> 1; if (nums[m] < 0) lo = m + 1; else hi = m; }
    const neg = lo;
    // first index with value > 0
    lo = 0; hi = n;
    while (lo < hi) { const m = (lo + hi) >> 1; if (nums[m] <= 0) lo = m + 1; else hi = m; }
    const pos = n - lo;
    return Math.max(neg, pos);
};
