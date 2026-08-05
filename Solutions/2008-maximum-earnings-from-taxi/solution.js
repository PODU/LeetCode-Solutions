/**
 * @param {number} n
 * @param {number[][]} rides
 * @return {number}
 */
var maxTaxiEarnings = function(n, rides) {
    const byEnd = Array.from({ length: n + 1 }, () => []);
    for (const [s, e, t] of rides) byEnd[e].push([s, t]);
    const dp = new Array(n + 1).fill(0);
    for (let i = 1; i <= n; i++) {
        dp[i] = dp[i - 1];
        for (const [s, t] of byEnd[i]) {
            const v = dp[s] + (i - s + t);
            if (v > dp[i]) dp[i] = v;
        }
    }
    return dp[n];
};
