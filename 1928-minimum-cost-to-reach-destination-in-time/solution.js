/**
 * @param {number} maxTime
 * @param {number[][]} edges
 * @param {number[]} passingFees
 * @return {number}
 */
// dynamic programming over elapsed time. dp[t][v] is the minimum total
var minCost = function(maxTime, edges, passingFees) {
    const n = passingFees.length;
    const INF = Infinity;
    // dp[t] is an array over cities
    const dp = Array.from({ length: maxTime + 1 }, () => new Array(n).fill(INF));
    dp[0][0] = passingFees[0];
    for (let t = 1; t <= maxTime; t++) {
        const cur = dp[t];
        for (const [x, y, w] of edges) {
            if (t >= w) {
                const fromX = dp[t - w][x];
                if (fromX !== INF && fromX + passingFees[y] < cur[y]) cur[y] = fromX + passingFees[y];
                const fromY = dp[t - w][y];
                if (fromY !== INF && fromY + passingFees[x] < cur[x]) cur[x] = fromY + passingFees[x];
            }
        }
    }
    let ans = INF;
    for (let t = 0; t <= maxTime; t++) ans = Math.min(ans, dp[t][n - 1]);
    return ans === INF ? -1 : ans;
};
