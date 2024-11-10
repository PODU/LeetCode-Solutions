/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var numberOfPaths = function(grid, k) {
    const MOD = 1000000007;
    const m = grid.length, n = grid[0].length;
    let dp = Array.from({ length: n }, () => new Array(k).fill(0));
    for (let i = 0; i < m; i++) {
        const ndp = Array.from({ length: n }, () => new Array(k).fill(0));
        for (let j = 0; j < n; j++) {
            const v = grid[i][j] % k;
            if (i === 0 && j === 0) { ndp[j][v] = 1; continue; }
            for (let r = 0; r < k; r++) {
                let ways = 0;
                if (i > 0) ways += dp[j][r];
                if (j > 0) ways += ndp[j - 1][r];
                if (ways) ndp[j][(r + v) % k] = (ndp[j][(r + v) % k] + ways) % MOD;
            }
        }
        dp = ndp;
    }
    return dp[n - 1][0];
};
