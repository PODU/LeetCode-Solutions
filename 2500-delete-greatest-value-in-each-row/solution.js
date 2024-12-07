/**
 * @param {number[][]} grid
 * @return {number}
 */
var deleteGreatestValue = function(grid) {
    for (const row of grid) row.sort((a, b) => a - b);
    const n = grid[0].length;
    let ans = 0;
    for (let j = 0; j < n; j++) {
        let colMax = 0;
        for (const row of grid) colMax = Math.max(colMax, row[j]);
        ans += colMax;
    }
    return ans;
};
