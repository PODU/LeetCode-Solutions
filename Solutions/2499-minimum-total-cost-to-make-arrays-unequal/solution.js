/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minimumTotalCost = function(nums1, nums2) {
    const n = nums1.length;
    const freq = new Map();
    let cost = 0, swaps = 0, majVal = 0, majCnt = 0;
    for (let i = 0; i < n; i++) {
        if (nums1[i] === nums2[i]) {
            cost += i;
            swaps++;
            const c = (freq.get(nums1[i]) || 0) + 1;
            freq.set(nums1[i], c);
            if (c > majCnt) { majCnt = c; majVal = nums1[i]; }
        }
    }
    // pull in non-conflict indices to break a dominating majority
    for (let i = 0; i < n && majCnt * 2 > swaps; i++) {
        if (nums1[i] !== nums2[i] && nums1[i] !== majVal && nums2[i] !== majVal) {
            cost += i;
            swaps++;
        }
    }
    if (majCnt * 2 > swaps) return -1;
    return cost;
};
