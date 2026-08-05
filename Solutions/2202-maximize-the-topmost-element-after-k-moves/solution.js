/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// with k moves we can either (a) remove up to k-1 elements and add one of
var maximumTop = function(nums, k) {
    const n = nums.length;
    if (k === 0) return nums[0];
    if (n === 1) return k % 2 === 0 ? nums[0] : -1;
    let best = -1;
    const lim = Math.min(k - 1, n);
    for (let i = 0; i < lim; i++) best = Math.max(best, nums[i]);
    if (k < n) best = Math.max(best, nums[k]);
    return best;
};
