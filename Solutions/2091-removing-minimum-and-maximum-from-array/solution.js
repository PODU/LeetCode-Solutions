/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDeletions = function(nums) {
    const n = nums.length;
    let mi = 0, ma = 0;
    for (let i = 0; i < n; i++) { if (nums[i] < nums[mi]) mi = i; if (nums[i] > nums[ma]) ma = i; }
    const lo = Math.min(mi, ma), hi = Math.max(mi, ma);
    return Math.min(hi + 1, n - lo, (lo + 1) + (n - hi));
};
