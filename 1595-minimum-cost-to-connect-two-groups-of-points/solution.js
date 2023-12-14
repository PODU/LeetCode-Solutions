/**
 * @param {number[][]} cost
 * @return {number}
 */
var connectTwoGroups = function(cost) {
    const m = cost.length, n = cost[0].length;
    const full = (1 << n) - 1;
    // minColCost[j] = cheapest group-1 point to cover group-2 point j
    const minCol = new Array(n).fill(Infinity);
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < m; i++) minCol[j] = Math.min(minCol[j], cost[i][j]);
    }
    const INF = Infinity;
    let dp = new Array(1 << n).fill(INF);
    dp[0] = 0;
    for (let i = 0; i < m; i++) {
        const next = new Array(1 << n).fill(INF);
        for (let mask = 0; mask <= full; mask++) {
            if (dp[mask] === INF) continue;
            for (let j = 0; j < n; j++) {
                const nm = mask | (1 << j);
                const v = dp[mask] + cost[i][j];
                if (v < next[nm]) next[nm] = v;
            }
        }
        dp = next;
    }
    let ans = INF;
    for (let mask = 0; mask <= full; mask++) {
        if (dp[mask] === INF) continue;
        let extra = 0;
        for (let j = 0; j < n; j++) if (!(mask & (1 << j))) extra += minCol[j];
        ans = Math.min(ans, dp[mask] + extra);
    }
    return ans;
};
