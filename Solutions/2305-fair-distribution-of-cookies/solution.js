/**
 * @param {number[]} cookies
 * @param {number} k
 * @return {number}
 */
var distributeCookies = function(cookies, k) {
    const n = cookies.length;
    const full = (1 << n) - 1;
    const sum = new Array(1 << n).fill(0);
    for (let mask = 1; mask <= full; mask++) {
        const low = mask & -mask;
        const idx = Math.log2(low);
        sum[mask] = sum[mask ^ low] + cookies[idx];
    }
    let dp = new Array(1 << n).fill(Infinity);
    for (let mask = 0; mask <= full; mask++) dp[mask] = sum[mask]; // 1 child takes whole mask
    for (let j = 2; j <= k; j++) {
        const ndp = new Array(1 << n).fill(Infinity);
        for (let mask = 0; mask <= full; mask++) {
            for (let sub = mask; sub > 0; sub = (sub - 1) & mask) {
                const val = Math.max(dp[mask ^ sub], sum[sub]);
                if (val < ndp[mask]) ndp[mask] = val;
            }
        }
        dp = ndp;
    }
    return dp[full];
};
