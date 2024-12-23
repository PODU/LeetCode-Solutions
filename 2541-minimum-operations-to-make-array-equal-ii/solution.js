/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
// each operation shifts k from one index to another, so per-index differences
var minOperations = function(nums1, nums2, k) {
    let pos = 0, total = 0;
    for (let i = 0; i < nums1.length; i++) {
        const d = nums1[i] - nums2[i];
        if (k === 0) { if (d !== 0) return -1; continue; }
        if (d % k !== 0) return -1;
        total += d;
        if (d > 0) pos += d / k;
    }
    if (total !== 0) return -1;
    return k === 0 ? 0 : pos;
};
