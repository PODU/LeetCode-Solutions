/**
 * @param {number[][]} grid
 * @return {number}
 */
var matrixScore = function(grid) {
    const m = grid.length;
    const n = grid[0].length;

    let score = m * (1 << (n - 1)); // column 0 all ones after row flips
    for (let j = 1; j < n; j++) {
        let ones = 0;
        for (let i = 0; i < m; i++) {
            // effective bit after flipping rows that started with 0
            ones += grid[i][j] ^ (grid[i][0] ^ 1);
        }
        score += Math.max(ones, m - ones) * (1 << (n - 1 - j));
    }
    return score;
};
