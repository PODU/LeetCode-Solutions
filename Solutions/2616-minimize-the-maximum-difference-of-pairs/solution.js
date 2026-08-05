/**
 * @param {number[]} nums
 * @param {number} p
 * @return {number}
 */
var minimizeMax = function(nums, p) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const canForm = (d) => {
        let count = 0;
        for (let i = 1; i < n; i++) {
            if (nums[i] - nums[i - 1] <= d) { count++; i++; if (count >= p) return true; }
        }
        return count >= p;
    };
    if (p === 0) return 0;
    let lo = 0, hi = nums[n - 1] - nums[0];
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canForm(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
