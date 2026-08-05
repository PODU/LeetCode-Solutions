/**
 * @param {number[][]} grid
 * @return {number}
 */
// the first robot descends from the top row to the bottom row at exactly
var gridGame = function(grid) {
    const n = grid[0].length;
    let rightTop = 0;
    for (let i = 1; i < n; i++) rightTop += grid[0][i];
    let leftBottom = 0;
    let ans = Infinity;
    for (let c = 0; c < n; c++) {
        ans = Math.min(ans, Math.max(rightTop, leftBottom));
        if (c + 1 < n) rightTop -= grid[0][c + 1];
        leftBottom += grid[1][c];
    }
    return ans;
};
