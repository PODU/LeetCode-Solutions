/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maximumsSplicedArray = function(nums1, nums2) {
    const n = nums1.length;
    let sum1 = 0, sum2 = 0;
    for (let i = 0; i < n; i++) { sum1 += nums1[i]; sum2 += nums2[i]; }
    const bestGain = (a, b) => { // max subarray sum of (b[i]-a[i]), floored at 0
        let cur = 0, best = 0;
        for (let i = 0; i < n; i++) {
            cur = Math.max(0, cur + b[i] - a[i]);
            best = Math.max(best, cur);
        }
        return best;
    };
    return Math.max(sum1 + bestGain(nums1, nums2), sum2 + bestGain(nums2, nums1));
};
