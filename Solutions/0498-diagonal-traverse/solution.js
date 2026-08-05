/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findDiagonalOrder = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const result = new Array(m * n);
    let idx = 0;
    for (let d = 0; d <= m + n - 2; d++) {
        if (d % 2 === 0) {
            // up-right: start at the lowest valid row on this diagonal
            let row = Math.min(d, m - 1);
            let col = d - row;
            while (row >= 0 && col < n) {
                result[idx++] = mat[row][col];
                row--;
                col++;
            }
        } else {
            let col = Math.min(d, n - 1);
            let row = d - col;
            while (col >= 0 && row < m) {
                result[idx++] = mat[row][col];
                row++;
                col--;
            }
        }
    }
    return result;
};
