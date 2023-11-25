/**
 * @param {number} n
 * @param {number[]} cuts
 * @return {number}
 */
var minCost = function(n, cuts) {
    const pts = [0, ...cuts.sort((a, b) => a - b), n];
    const m = pts.length;
    const dp = Array.from({ length: m }, () => new Float64Array(m));
    for (let len = 2; len < m; len++) {
        for (let i = 0; i + len < m; i++) {
            const j = i + len;
            let best = Infinity;
            for (let k = i + 1; k < j; k++) {
                const v = dp[i][k] + dp[k][j];
                if (v < best) best = v;
            }
            dp[i][j] = best + pts[j] - pts[i];
        }
    }
    return dp[0][m - 1];
};
