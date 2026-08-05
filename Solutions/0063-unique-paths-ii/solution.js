/**
 * @param {number[][]} obstacleGrid
 * @return {number}
 */
var uniquePathsWithObstacles = function(obstacleGrid) {
    const n = obstacleGrid[0].length;
    const dp = new Array(n).fill(0);

    // starting cell: 1 way if it is not itself an obstacle
    dp[0] = obstacleGrid[0][0] === 1 ? 0 : 1;

    for (let i = 0; i < obstacleGrid.length; i++) {
        const row = obstacleGrid[i];
        for (let j = 0; j < n; j++) {
            if (row[j] === 1) {
                dp[j] = 0; // blocked: unreachable
            } else if (j > 0) {
                dp[j] += dp[j - 1]; // from above (dp[j]) plus from left (dp[j-1])
            }
            // j === 0 with non-obstacle: keep value carried from the row above
        }
    }
    return dp[n - 1];
};
