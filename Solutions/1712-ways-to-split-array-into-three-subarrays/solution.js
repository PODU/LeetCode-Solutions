/**
 * @param {number[]} nums
 * @return {number}
 */
var waysToSplit = function(nums) {
    const MOD = 1000000007;
    const n = nums.length;
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + nums[i];
    const total = pre[n];
    let ans = 0, lo = 1, hi = 1;
    for (let i = 1; i < n - 1; i++) {
        const left = pre[i];
        // lowest j with pre[j] >= 2*left
        if (lo <= i) lo = i + 1;
        while (lo < n && pre[lo] < 2 * left) lo++;
        if (hi <= i) hi = i + 1;
        while (hi < n && 2 * pre[hi] <= total + left) hi++;
        // valid j in [lo, hi-1], also j <= n-1 (right non-empty)
        const rHi = Math.min(hi - 1, n - 1);
        if (rHi >= lo) ans = (ans + rHi - lo + 1) % MOD;
    }
    return ans;
};
