/**
 * @param {number[][]} grid
 * @return {number}
 */
// an hourglass is centered at (i,j) with the three cells above, the center, and the
var maxSum = function(grid) {
    const m = grid.length, n = grid[0].length;
    let best = 0;
    for (let i = 1; i < m - 1; i++) {
        for (let j = 1; j < n - 1; j++) {
            const sum = grid[i - 1][j - 1] + grid[i - 1][j] + grid[i - 1][j + 1]
                + grid[i][j]
                + grid[i + 1][j - 1] + grid[i + 1][j] + grid[i + 1][j + 1];
            if (sum > best) best = sum;
        }
    }
    return best;
};
