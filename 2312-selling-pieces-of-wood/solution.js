/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} prices
 * @return {number}
 */
var sellingWood = function(m, n, prices) {
    const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (const [h, w, p] of prices) best[h][w] = p;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let h = 1; h <= m; h++) {
        for (let w = 1; w <= n; w++) {
            let cur = best[h][w];
            for (let i = 1; i <= h >> 1; i++) cur = Math.max(cur, dp[i][w] + dp[h - i][w]);
            for (let j = 1; j <= w >> 1; j++) cur = Math.max(cur, dp[h][j] + dp[h][w - j]);
            dp[h][w] = cur;
        }
    }
    return dp[m][n];
};
