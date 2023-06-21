/**
 * @param {number[][]} grid
 * @return {number}
 */
var largest1BorderedSquare = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    const left = Array.from({ length: m }, () => new Array(n).fill(0));
    const up = Array.from({ length: m }, () => new Array(n).fill(0));

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 1) {
                left[r][c] = (c > 0 ? left[r][c - 1] : 0) + 1;
                up[r][c] = (r > 0 ? up[r - 1][c] : 0) + 1;
            }
        }
    }

    let best = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const cap = Math.min(left[r][c], up[r][c]);
            for (let side = cap; side > best; side--) {
                if (left[r - side + 1][c] >= side && up[r][c - side + 1] >= side) {
                    best = side;
                    break;
                }
            }
        }
    }
    return best * best;
};
