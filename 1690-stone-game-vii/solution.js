/**
 * @param {number[]} stones
 * @return {number}
 */
var stoneGameVII = function(stones) {
    const n = stones.length;
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + stones[i];
    const sum = (i, j) => pre[j + 1] - pre[i];
    const dp = Array.from({ length: n }, () => new Int32Array(n));
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i + len - 1 < n; i++) {
            const j = i + len - 1;
            dp[i][j] = Math.max(
                sum(i + 1, j) - dp[i + 1][j],
                sum(i, j - 1) - dp[i][j - 1]
            );
        }
    }
    return dp[0][n - 1];
};
