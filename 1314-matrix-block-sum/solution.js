/**
 * @param {number[][]} mat
 * @param {number} k
 * @return {number[][]}
 */
var matrixBlockSum = function(mat, k) {
    const m = mat.length;
    const n = mat[0].length;
    const prefix = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            prefix[r + 1][c + 1] = mat[r][c] +
                prefix[r][c + 1] + prefix[r + 1][c] - prefix[r][c];
        }
    }

    const out = Array.from({ length: m }, () => new Array(n));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const r1 = Math.max(0, r - k), c1 = Math.max(0, c - k);
            const r2 = Math.min(m - 1, r + k), c2 = Math.min(n - 1, c + k);
            out[r][c] = prefix[r2 + 1][c2 + 1] - prefix[r1][c2 + 1] -
                        prefix[r2 + 1][c1] + prefix[r1][c1];
        }
    }
    return out;
};
