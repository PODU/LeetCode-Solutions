/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxDotProduct = function(nums1, nums2) {
    const m = nums2.length;
    let prev = new Array(m).fill(-Infinity);

    for (let i = 0; i < nums1.length; i++) {
        const cur = new Array(m).fill(-Infinity);
        for (let j = 0; j < m; j++) {
            const prod = nums1[i] * nums2[j];
            let best = prod;
            if (i > 0 && j > 0 && prev[j - 1] > 0) best = prod + prev[j - 1];
            if (i > 0) best = Math.max(best, prev[j]);
            if (j > 0) best = Math.max(best, cur[j - 1]);
            cur[j] = best;
        }
        prev = cur;
    }
    return prev[m - 1];
};
