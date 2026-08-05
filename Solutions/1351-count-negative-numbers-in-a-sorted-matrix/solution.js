/**
 * @param {number[][]} grid
 * @return {number}
 */
var countNegatives = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let count = 0;
    let r = m - 1, c = 0;
    while (r >= 0 && c < n) {
        if (grid[r][c] < 0) {
            count += n - c;
            r--;
        } else {
            c++;
        }
    }
    return count;
};
