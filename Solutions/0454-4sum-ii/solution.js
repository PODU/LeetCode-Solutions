/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number[]} nums3
 * @param {number[]} nums4
 * @return {number}
 */
// split the four arrays into two halves
var fourSumCount = function(nums1, nums2, nums3, nums4) {
    const sums = new Map();
    for (let i = 0; i < nums1.length; i++) {
        for (let j = 0; j < nums2.length; j++) {
            const s = nums1[i] + nums2[j];
            sums.set(s, (sums.get(s) || 0) + 1);
        }
    }
    let count = 0;
    for (let i = 0; i < nums3.length; i++) {
        for (let j = 0; j < nums4.length; j++) {
            count += sums.get(-(nums3[i] + nums4[j])) || 0;
        }
    }
    return count;
};
