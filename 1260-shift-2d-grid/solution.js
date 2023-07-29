/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
// flatten index arithmetic — new position of flat index i is
var shiftGrid = function(grid, k) {
    const m = grid.length;
    const n = grid[0].length;
    const total = m * n;
    k %= total;

    const out = Array.from({ length: m }, () => new Array(n));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const to = (r * n + c + k) % total;
            out[Math.floor(to / n)][to % n] = grid[r][c];
        }
    }
    return out;
};
