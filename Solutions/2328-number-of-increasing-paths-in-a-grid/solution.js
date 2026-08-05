/**
 * @param {number[][]} grid
 * @return {number}
 */
// let dp[cell] be the number of strictly increasing paths starting at that cell
var countPaths = function(grid) {
    const MOD = 1000000007n;
    const m = grid.length, n = grid[0].length;
    const cells = [];
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) cells.push([grid[r][c], r, c]);
    cells.sort((a, b) => b[0] - a[0]); // decreasing value
    const dp = Array.from({ length: m }, () => new Array(n).fill(1n));
    const dirs = [[0, 1], [0, -1], [1, 0], [-1, 0]];
    for (const [v, r, c] of cells) {
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] > v) {
                dp[r][c] = (dp[r][c] + dp[nr][nc]) % MOD;
            }
        }
    }
    let ans = 0n;
    for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) ans = (ans + dp[r][c]) % MOD;
    return Number(ans);
};
