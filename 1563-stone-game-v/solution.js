/**
 * @param {number[]} stoneValue
 * @return {number}
 */
var stoneGameV = function(stoneValue) {
    const n = stoneValue.length;
    const pre = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + stoneValue[i];
    const sum = (i, j) => pre[j + 1] - pre[i];
    const dp = Array.from({ length: n }, () => new Int32Array(n));
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            let best = 0;
            for (let k = i; k < j; k++) {
                const l = sum(i, k), r = sum(k + 1, j);
                if (l < r) best = Math.max(best, l + dp[i][k]);
                else if (l > r) best = Math.max(best, r + dp[k + 1][j]);
                else best = Math.max(best, l + dp[i][k], r + dp[k + 1][j]);
            }
            dp[i][j] = best;
        }
    }
    return dp[0][n - 1];
};
