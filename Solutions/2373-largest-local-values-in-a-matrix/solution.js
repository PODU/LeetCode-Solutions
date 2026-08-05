/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
// for each top-left corner of a 3x3 window, take the max of its 9 cells to fill the
var largestLocal = function(grid) {
    const n = grid.length;
    const res = Array.from({ length: n - 2 }, () => new Array(n - 2).fill(0));
    for (let i = 0; i < n - 2; i++) {
        for (let j = 0; j < n - 2; j++) {
            let mx = 0;
            for (let di = 0; di < 3; di++)
                for (let dj = 0; dj < 3; dj++)
                    mx = Math.max(mx, grid[i + di][j + dj]);
            res[i][j] = mx;
        }
    }
    return res;
};
