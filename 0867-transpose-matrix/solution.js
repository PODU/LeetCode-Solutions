/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
// allocate an n x m result and copy each element to its flipped
var transpose = function(matrix) {
    const m = matrix.length;
    const n = matrix[0].length;
    const out = Array.from({ length: n }, () => new Array(m));
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            out[j][i] = matrix[i][j];
        }
    }
    return out;
};
