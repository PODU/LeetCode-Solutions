/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
// toeplitz Matrix A matrix is Toeplitz when every diagonal holds a single value, i.e.
var isToeplitzMatrix = function(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    for (let i = 1; i < m; i++) {
        for (let j = 1; j < n; j++) {
            if (matrix[i][j] !== matrix[i - 1][j - 1]) return false;
        }
    }
    return true;
};
