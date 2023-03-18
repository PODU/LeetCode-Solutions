/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// the gap max - min shrinks by at most 2k (raise the min by k, lower
var smallestRangeI = function(nums, k) {
    let min = Infinity, max = -Infinity;
    for (const v of nums) {
        if (v < min) min = v;
        if (v > max) max = v;
    }
    return Math.max(0, max - min - 2 * k);
};
