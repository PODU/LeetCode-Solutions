/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
var minAbsoluteSumDiff = function(nums1, nums2) {
    const MOD = 1000000007;
    const n = nums1.length;
    const sorted = [...nums1].sort((a, b) => a - b);
    let base = 0, maxGain = 0;
    for (let i = 0; i < n; i++) {
        const diff = Math.abs(nums1[i] - nums2[i]);
        base += diff;
        const target = nums2[i];
        // binary search closest value in sorted
        let lo = 0, hi = n - 1, bestDiff = diff;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            const d = Math.abs(sorted[mid] - target);
            if (d < bestDiff) bestDiff = d;
            if (sorted[mid] < target) lo = mid + 1;
            else if (sorted[mid] > target) hi = mid - 1;
            else { bestDiff = 0; break; }
        }
        const gain = diff - bestDiff;
        if (gain > maxGain) maxGain = gain;
    }
    return (base - maxGain) % MOD;
};
