/**
 * @param {number[][]} matrix
 * @return {boolean}
 */
// values are guaranteed in [1, n], so a row (or column) contains all of
var checkValid = function(matrix) {
    const n = matrix.length;
    for (let i = 0; i < n; i++) {
        const rs = new Set(), cs = new Set();
        for (let j = 0; j < n; j++) { rs.add(matrix[i][j]); cs.add(matrix[j][i]); }
        if (rs.size !== n || cs.size !== n) return false;
    }
    return true;
};
