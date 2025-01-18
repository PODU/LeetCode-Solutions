/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var checkValidGrid = function(grid) {
    if (grid[0][0] !== 0) return false;
    const n = grid.length;
    const pos = new Array(n * n);
    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) pos[grid[r][c]] = [r, c];
    }
    for (let v = 1; v < n * n; v++) {
        const [r1, c1] = pos[v - 1], [r2, c2] = pos[v];
        const dr = Math.abs(r1 - r2), dc = Math.abs(c1 - c2);
        if (!((dr === 1 && dc === 2) || (dr === 2 && dc === 1))) return false;
    }
    return true;
};
