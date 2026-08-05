/**
 * @param {number[][]} matrix
 * @return {number}
 */
var largestSubmatrix = function(matrix) {
    const m = matrix.length, n = matrix[0].length;
    const h = new Array(n).fill(0);
    let best = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            h[c] = matrix[r][c] === 0 ? 0 : h[c] + 1;
        }
        const sorted = h.slice().sort((a, b) => b - a);
        for (let k = 0; k < n; k++) {
            best = Math.max(best, sorted[k] * (k + 1));
        }
    }
    return best;
};
