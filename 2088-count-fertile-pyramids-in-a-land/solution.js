/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const m = grid.length, n = grid[0].length;
    const count = (g) => {
        const dp = Array.from({ length: m }, () => new Array(n).fill(0));
        let cnt = 0;
        for (let i = m - 1; i >= 0; i--) {
            for (let j = 0; j < n; j++) {
                if (g[i][j] === 0) { dp[i][j] = 0; continue; }
                if (i === m - 1 || j === 0 || j === n - 1) dp[i][j] = 1;
                else dp[i][j] = Math.min(dp[i + 1][j - 1], dp[i + 1][j], dp[i + 1][j + 1]) + 1;
                cnt += dp[i][j] - 1;
            }
        }
        return cnt;
    };
    return count(grid) + count(grid.slice().reverse());
};
