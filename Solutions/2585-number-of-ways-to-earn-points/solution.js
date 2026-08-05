/**
 * @param {number} target
 * @param {number[][]} types
 * @return {number}
 */
// bounded-knapsack counting DP. dp[t] = number of ways to reach exactly t points. For each
var waysToReachTarget = function(target, types) {
    const MOD = 1000000007;
    const dp = new Array(target + 1).fill(0);
    dp[0] = 1;
    for (const [count, marks] of types) {
        for (let t = target; t >= 1; t--) {
            for (let c = 1; c <= count && c * marks <= t; c++) {
                dp[t] = (dp[t] + dp[t - c * marks]) % MOD;
            }
        }
    }
    return dp[target];
};
