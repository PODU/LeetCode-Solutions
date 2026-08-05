/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var advantageCount = function(nums1, nums2) {
    const n = nums1.length;
    const sorted1 = nums1.slice().sort((a, b) => a - b);
    const order2 = Array.from({ length: n }, (_, i) => i)
        .sort((a, b) => nums2[b] - nums2[a]); // indices of nums2, descending value

    const result = new Array(n);
    let lo = 0, hi = n - 1; // remaining sorted1 window
    for (const idx of order2) {
        if (sorted1[hi] > nums2[idx]) {
            result[idx] = sorted1[hi--]; // win with our best
        } else {
            result[idx] = sorted1[lo++]; // sacrifice our worst
        }
    }
    return result;
};
