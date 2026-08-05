/**
 * @param {number} steps
 * @param {number} arrLen
 * @return {number}
 */
var numWays = function(steps, arrLen) {
    const MOD = 1000000007n;
    const width = Math.min(arrLen, (steps >> 1) + 1);
    let dp = new Array(width).fill(0n);
    dp[0] = 1n;

    for (let s = 0; s < steps; s++) {
        const next = new Array(width).fill(0n);
        for (let p = 0; p < width; p++) {
            if (dp[p] === 0n) continue;
            next[p] = (next[p] + dp[p]) % MOD;
            if (p > 0) next[p - 1] = (next[p - 1] + dp[p]) % MOD;
            if (p < width - 1) next[p + 1] = (next[p + 1] + dp[p]) % MOD;
        }
        dp = next;
    }
    return Number(dp[0]);
};
