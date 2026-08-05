/**
 * @param {number[][]} grid
 * @return {number}
 */
var numMagicSquaresInside = function(grid) {
    const m = grid.length;
    const n = m ? grid[0].length : 0;
    if (m < 3 || n < 3) return 0;

    const isMagic = (r, c) => {
        if (grid[r + 1][c + 1] !== 5) return false;

        const seen = new Array(10).fill(false);
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                const v = grid[r + i][c + j];
                if (v < 1 || v > 9 || seen[v]) return false;
                seen[v] = true;
            }
        }

        for (let i = 0; i < 3; i++) {
            if (grid[r + i][c] + grid[r + i][c + 1] + grid[r + i][c + 2] !== 15) return false;
            if (grid[r][c + i] + grid[r + 1][c + i] + grid[r + 2][c + i] !== 15) return false;
        }
        if (grid[r][c] + grid[r + 1][c + 1] + grid[r + 2][c + 2] !== 15) return false;
        if (grid[r][c + 2] + grid[r + 1][c + 1] + grid[r + 2][c] !== 15) return false;

        return true;
    };

    let count = 0;
    for (let r = 0; r + 2 < m; r++) {
        for (let c = 0; c + 2 < n; c++) {
            if (isMagic(r, c)) count++;
        }
    }
    return count;
};
