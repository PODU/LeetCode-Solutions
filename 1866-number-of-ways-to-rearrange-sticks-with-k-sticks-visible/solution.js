/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var rearrangeSticks = function(n, k) {
    const MOD = 1000000007n;
    let dp = new Array(k + 1).fill(0n);
    dp[0] = 1n;
    for (let i = 1; i <= n; i++) {
        const ndp = new Array(k + 1).fill(0n);
        const mult = BigInt(i - 1);
        for (let j = 1; j <= Math.min(i, k); j++) {
            ndp[j] = (dp[j - 1] + mult * dp[j]) % MOD;
        }
        dp = ndp;
    }
    return Number(dp[k]);
};
