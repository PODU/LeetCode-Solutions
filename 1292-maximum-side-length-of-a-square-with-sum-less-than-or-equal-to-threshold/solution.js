/**
 * @param {number[][]} mat
 * @param {number} threshold
 * @return {number}
 */
var maxSideLength = function(mat, threshold) {
    const m = mat.length;
    const n = mat[0].length;
    const prefix = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            prefix[r + 1][c + 1] = mat[r][c] +
                prefix[r][c + 1] + prefix[r + 1][c] - prefix[r][c];
        }
    }

    const squareSum = (r, c, side) =>
        prefix[r + side][c + side] - prefix[r][c + side] -
        prefix[r + side][c] + prefix[r][c];

    let best = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            while (r + best < m && c + best < n &&
                   squareSum(r, c, best + 1) <= threshold) {
                best++;
            }
        }
    }
    return best;
};
