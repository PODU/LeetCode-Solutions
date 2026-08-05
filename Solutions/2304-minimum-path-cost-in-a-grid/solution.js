/**
 * @param {number[][]} grid
 * @param {number[][]} moveCost
 * @return {number}
 */
// DP row by row. dp[c] is the minimum cost of a path reaching cell (row, c)
var minPathCost = function(grid, moveCost) {
    const m = grid.length, n = grid[0].length;
    let dp = grid[0].slice();
    for (let r = 1; r < m; r++) {
        const ndp = new Array(n).fill(Infinity);
        for (let c = 0; c < n; c++) {
            for (let p = 0; p < n; p++) {
                const cand = dp[p] + moveCost[grid[r - 1][p]][c] + grid[r][c];
                if (cand < ndp[c]) ndp[c] = cand;
            }
        }
        dp = ndp;
    }
    return Math.min(...dp);
};
