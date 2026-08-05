/**
 * @param {string[]} nums
 * @param {number} k
 * @return {string}
 */
// the strings are non-negative integers without leading zeros, so
var kthLargestNumber = function(nums, k) {
    nums.sort((a, b) => a.length !== b.length ? a.length - b.length : (a < b ? -1 : a > b ? 1 : 0));
    return nums[nums.length - k];
};
