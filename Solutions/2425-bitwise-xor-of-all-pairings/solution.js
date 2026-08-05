/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var xorAllNums = function(nums1, nums2) {
    const n = nums1.length, m = nums2.length;
    let res = 0;
    if (m % 2 === 1) for (const x of nums1) res ^= x;
    if (n % 2 === 1) for (const x of nums2) res ^= x;
    return res;
};
