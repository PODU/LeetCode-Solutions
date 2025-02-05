/**
 * @param {number[][]} grid
 * @return {number[]}
 */
// for each column, the width is the maximum string length of its entries (String(x) already
var findColumnWidth = function(grid) {
    const m = grid.length, n = grid[0].length;
    const ans = new Array(n).fill(0);
    for (let j = 0; j < n; j++) {
        for (let i = 0; i < m; i++) {
            ans[j] = Math.max(ans[j], String(grid[i][j]).length);
        }
    }
    return ans;
};
