/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var minimumIncompatibility = function(nums, k) {
    const n = nums.length;
    const size = n / k;
    const cnt = new Map();
    for (const x of nums) {
        cnt.set(x, (cnt.get(x) || 0) + 1);
        if (cnt.get(x) > k) return -1;
    }
    const full = (1 << n) - 1;
    const incompat = new Int32Array(1 << n).fill(-1);
    for (let mask = 0; mask <= full; mask++) {
        let bits = 0;
        for (let i = 0; i < n; i++) if (mask & (1 << i)) bits++;
        if (bits !== size) continue;
        const seen = new Set();
        let mn = Infinity, mx = -Infinity, ok = true;
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) {
                if (seen.has(nums[i])) { ok = false; break; }
                seen.add(nums[i]);
                if (nums[i] < mn) mn = nums[i];
                if (nums[i] > mx) mx = nums[i];
            }
        }
        if (ok) incompat[mask] = mx - mn;
    }
    const dp = new Int32Array(1 << n).fill(0x3f3f3f3f);
    dp[0] = 0;
    for (let mask = 0; mask < full; mask++) {
        if (dp[mask] === 0x3f3f3f3f) continue;
        let low = 0; while (mask & (1 << low)) low++;
        const rest = full ^ mask;
        for (let g = rest; g > 0; g = (g - 1) & rest) {
            if (!(g & (1 << low))) continue;
            if (incompat[g] < 0) continue;
            const nm = mask | g;
            if (dp[mask] + incompat[g] < dp[nm]) dp[nm] = dp[mask] + incompat[g];
        }
    }
    return dp[full] === 0x3f3f3f3f ? -1 : dp[full];
};
