/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minNumber = function(nums1, nums2) {
    const set1 = new Set(nums1), set2 = new Set(nums2);
    let common = Infinity;
    for (const d of set1) if (set2.has(d)) common = Math.min(common, d);
    if (common !== Infinity) return common;
    const a = Math.min(...nums1), b = Math.min(...nums2);
    return Math.min(a, b) * 10 + Math.max(a, b);
};
