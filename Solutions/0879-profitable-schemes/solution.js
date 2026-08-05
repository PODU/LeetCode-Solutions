/**
 * @param {number} n
 * @param {number} minProfit
 * @param {number[]} group
 * @param {number[]} profit
 * @return {number}
 */
var profitableSchemes = function(n, minProfit, group, profit) {
    const MOD = 1000000007;
    const dp = Array.from({ length: n + 1 }, () => new Array(minProfit + 1).fill(0));
    dp[0][0] = 1; // empty scheme

    for (let i = 0; i < group.length; i++) {
        const g = group[i];
        const pr = profit[i];
        for (let j = n; j >= g; j--) {
            for (let p = minProfit; p >= 0; p--) {
                const src = dp[j - g][p];
                if (src === 0) continue;
                const np = Math.min(minProfit, p + pr);
                dp[j][np] = (dp[j][np] + src) % MOD;
            }
        }
    }

    let total = 0;
    for (let j = 0; j <= n; j++) {
        total = (total + dp[j][minProfit]) % MOD;
    }
    return total;
};
