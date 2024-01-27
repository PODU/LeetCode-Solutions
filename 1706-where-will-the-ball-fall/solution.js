/**
 * @param {number[][]} grid
 * @return {number[]}
 */
var findBall = function(grid) {
    const m = grid.length, n = grid[0].length;
    const res = new Array(n);
    for (let start = 0; start < n; start++) {
        let col = start;
        for (let row = 0; row < m; row++) {
            const dir = grid[row][col];
            const next = col + dir;
            if (next < 0 || next >= n || grid[row][next] !== dir) { col = -1; break; }
            col = next;
        }
        res[start] = col;
    }
    return res;
};
