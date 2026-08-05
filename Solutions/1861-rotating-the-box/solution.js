/**
 * @param {character[][]} boxGrid
 * @return {character[][]}
 */
var rotateTheBox = function(boxGrid) {
    const m = boxGrid.length, n = boxGrid[0].length;
    for (let r = 0; r < m; r++) {
        let write = n - 1;
        for (let c = n - 1; c >= 0; c--) {
            if (boxGrid[r][c] === '*') write = c - 1;
            else if (boxGrid[r][c] === '#') {
                boxGrid[r][c] = '.';
                boxGrid[r][write] = '#';
                write--;
            }
        }
    }
    const res = Array.from({ length: n }, () => new Array(m));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            res[c][m - 1 - r] = boxGrid[r][c];
        }
    }
    return res;
};
