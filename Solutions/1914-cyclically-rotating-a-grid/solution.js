/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
// each concentric layer rotates independently. Flatten a layer into a
var rotateGrid = function(grid, k) {
    const m = grid.length, n = grid[0].length;
    const layers = Math.min(m, n) / 2;
    for (let l = 0; l < layers; l++) {
        const top = l, bottom = m - 1 - l, left = l, right = n - 1 - l;
        // collect layer cells counter-clockwise
        const cells = [];
        for (let r = top; r <= bottom; r++) cells.push([r, left]); // down left col
        for (let c = left + 1; c <= right; c++) cells.push([bottom, c]); // right along bottom
        for (let r = bottom - 1; r >= top; r--) cells.push([r, right]); // up right col
        for (let c = right - 1; c > left; c--) cells.push([top, c]); // left along top
        const len = cells.length;
        const vals = cells.map(([r, c]) => grid[r][c]);
        const shift = k % len;
        for (let i = 0; i < len; i++) {
            const [r, c] = cells[i];
            grid[r][c] = vals[(i - shift + len) % len];
        }
    }
    return grid;
};
