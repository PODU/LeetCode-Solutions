/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {boolean}
 */
var searchMatrix = function(matrix, target) {
    const m = matrix.length;
    if (m === 0) return false;
    const n = matrix[0].length;

    let row = 0;
    let col = n - 1;

    while (row < m && col >= 0) {
        const val = matrix[row][col];
        if (val === target) return true;
        if (val > target) col--;
        else row++;
    }

    return false;
};
