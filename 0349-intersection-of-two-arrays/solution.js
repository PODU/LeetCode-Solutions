/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
// build a Set from nums1 for O(1) membership tests
var intersection = function(nums1, nums2) {
    const seen = new Set(nums1);
    const result = [];
    for (const num of nums2) {
        if (seen.has(num)) {
            result.push(num);
            seen.delete(num);
        }
    }
    return result;
};
