/**
 * @param {number} n
 * @param {number} delay
 * @param {number} forget
 * @return {number}
 */
var peopleAwareOfSecret = function(n, delay, forget) {
    const MOD = 1000000007n;
    const dp = new Array(n + 1).fill(0n);
    dp[1] = 1n;
    let windowSum = 0n; // sum of dp over shareable days for the current day
    for (let d = 2; d <= n; d++) {
        if (d - delay >= 1) windowSum = (windowSum + dp[d - delay]) % MOD;
        if (d - forget >= 1) windowSum = (windowSum - dp[d - forget] + MOD) % MOD;
        dp[d] = windowSum;
    }
    let ans = 0n;
    for (let d = Math.max(1, n - forget + 1); d <= n; d++) ans = (ans + dp[d]) % MOD;
    return Number(ans);
};
