/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var goodIndices = function(nums, k) {
    const n = nums.length;
    const nonIncEnd = new Array(n).fill(1); // non-increasing run ending at j
    const nonDecStart = new Array(n).fill(1); // non-decreasing run starting at j
    for (let i = 1; i < n; i++) if (nums[i] <= nums[i - 1]) nonIncEnd[i] = nonIncEnd[i - 1] + 1;
    for (let i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) nonDecStart[i] = nonDecStart[i + 1] + 1;
    const res = [];
    for (let i = k; i < n - k; i++) {
        if (nonIncEnd[i - 1] >= k && nonDecStart[i + 1] >= k) res.push(i);
    }
    return res;
};
