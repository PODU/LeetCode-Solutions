/**
 * @param {number[][]} grid
 * @return {number}
 */
var minFallingPathSum = function(grid) {
    const n = grid.length;
    let best = 0, second = 0, bestCol = -1;

    for (let r = 0; r < n; r++) {
        let nb = Infinity, ns = Infinity, nbCol = -1;
        for (let c = 0; c < n; c++) {
            const total = grid[r][c] + (c === bestCol ? second : best);
            if (total < nb) {
                ns = nb;
                nb = total;
                nbCol = c;
            } else if (total < ns) {
                ns = total;
            }
        }
        best = nb;
        second = ns;
        bestCol = nbCol;
    }
    return best;
};
