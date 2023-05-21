/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
// classic LCS DP with a rolling row
var maxUncrossedLines = function(nums1, nums2) {
    const n = nums2.length;
    let prev = new Array(n + 1).fill(0);
    let cur = new Array(n + 1).fill(0);

    for (let i = 1; i <= nums1.length; i++) {
        for (let j = 1; j <= n; j++) {
            cur[j] = nums1[i - 1] === nums2[j - 1]
                ? prev[j - 1] + 1
                : Math.max(prev[j], cur[j - 1]);
        }
        [prev, cur] = [cur, prev];
    }
    return prev[n];
};
