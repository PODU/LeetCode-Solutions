/**
 * @param {character[][]} grid
 * @return {boolean}
 */
var hasValidPath = function(grid) {
    const m = grid.length, n = grid[0].length;
    if ((m + n - 1) % 2 !== 0) return false;
    if (grid[0][0] !== '(' || grid[m - 1][n - 1] !== ')') return false;
    const delta = (ch) => (ch === '(' ? 1 : -1);

    const dp = Array.from({ length: m }, () => Array.from({ length: n }, () => new Set()));
    dp[0][0].add(1);
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (i === 0 && j === 0) continue;
            const cur = dp[i][j], d = delta(grid[i][j]);
            const add = (prev) => { for (const b of prev) { const nb = b + d; if (nb >= 0) cur.add(nb); } };
            if (i > 0) add(dp[i - 1][j]);
            if (j > 0) add(dp[i][j - 1]);
        }
    }
    return dp[m - 1][n - 1].has(0);
};
