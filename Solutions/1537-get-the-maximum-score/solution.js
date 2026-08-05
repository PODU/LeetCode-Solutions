/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var maxSum = function(nums1, nums2) {
    const MOD = 1000000007;
    let i = 0, j = 0, sum1 = 0, sum2 = 0, total = 0;
    const n = nums1.length, m = nums2.length;
    while (i < n || j < m) {
        if (j >= m || (i < n && nums1[i] < nums2[j])) {
            sum1 += nums1[i++];
        } else if (i >= n || nums2[j] < nums1[i]) {
            sum2 += nums2[j++];
        } else {
            total += Math.max(sum1, sum2) + nums1[i];
            sum1 = 0; sum2 = 0;
            i++; j++;
        }
    }
    total += Math.max(sum1, sum2);
    return total % MOD;
};
