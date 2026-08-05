/**
 * @param {number[]} nums
 * @param {number[]} quantity
 * @return {boolean}
 */
var canDistribute = function(nums, quantity) {
    const freq = new Map();
    for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
    const counts = [...freq.values()];
    const m = quantity.length;
    const full = (1 << m) - 1;
    const need = new Int32Array(1 << m);
    for (let mask = 1; mask <= full; mask++) {
        const low = mask & -mask;
        const idx = Math.log2(low);
        need[mask] = need[mask ^ low] + quantity[idx];
    }
    let dp = new Uint8Array(1 << m);
    dp[0] = 1;
    for (const c of counts) {
        const ndp = dp.slice();
        for (let mask = 0; mask <= full; mask++) {
            if (!dp[mask]) continue;
            const rest = full ^ mask;
            // iterate submasks of rest
            for (let sub = rest; sub > 0; sub = (sub - 1) & rest) {
                if (need[sub] <= c) ndp[mask | sub] = 1;
            }
        }
        dp = ndp;
        if (dp[full]) return true;
    }
    return dp[full] === 1;
};
