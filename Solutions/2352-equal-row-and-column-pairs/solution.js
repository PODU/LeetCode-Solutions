/**
 * @param {number[][]} grid
 * @return {number}
 */
var equalPairs = function(grid) {
    const n = grid.length;
    const rowCount = new Map();
    for (const row of grid) {
        const key = row.join(',');
        rowCount.set(key, (rowCount.get(key) || 0) + 1);
    }
    let ans = 0;
    for (let c = 0; c < n; c++) {
        const col = [];
        for (let r = 0; r < n; r++) col.push(grid[r][c]);
        ans += rowCount.get(col.join(',')) || 0;
    }
    return ans;
};
