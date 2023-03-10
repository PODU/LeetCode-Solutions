/**
 * @param {number[][]} grid
 * @return {number}
 */
var surfaceArea = function(grid) {
    const n = grid.length;
    let area = 0;
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const v = grid[i][j];
            if (v > 0) area += 4 * v + 2;
            if (i + 1 < n) area -= 2 * Math.min(v, grid[i + 1][j]);
            if (j + 1 < n) area -= 2 * Math.min(v, grid[i][j + 1]);
        }
    }
    return area;
};
