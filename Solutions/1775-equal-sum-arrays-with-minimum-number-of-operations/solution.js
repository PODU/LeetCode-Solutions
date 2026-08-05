/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minOperations = function(nums1, nums2) {
    let sum1 = 0, sum2 = 0;
    for (const x of nums1) sum1 += x;
    for (const x of nums2) sum2 += x;
    if (sum1 > sum2) return minOperations(nums2, nums1); // ensure sum1 <= sum2

    let gap = sum2 - sum1;
    // gains bucket[g] = how many elements can contribute a gain of g (1..5)
    const gains = new Int32Array(6);
    for (const v of nums1) gains[6 - v]++; // raise toward 6
    for (const v of nums2) gains[v - 1]++; // lower toward 1

    let ops = 0;
    for (let g = 5; g >= 1 && gap > 0; g--) {
        while (gains[g] > 0 && gap > 0) {
            gap -= g;
            gains[g]--;
            ops++;
        }
    }
    return gap <= 0 ? ops : -1;
};
