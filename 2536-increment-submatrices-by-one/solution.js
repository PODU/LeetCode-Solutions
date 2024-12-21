/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[][]}
 */
var rangeAddQueries = function(n, queries) {
    const diff = Array.from({ length: n + 1 }, () => new Array(n + 1).fill(0));
    for (const [r1, c1, r2, c2] of queries) {
        diff[r1][c1] += 1;
        diff[r2 + 1][c1] -= 1;
        diff[r1][c2 + 1] -= 1;
        diff[r2 + 1][c2 + 1] += 1;
    }
    const mat = Array.from({ length: n }, () => new Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const up = i > 0 ? mat[i - 1][j] : 0;
            const left = j > 0 ? mat[i][j - 1] : 0;
            const diagonal = i > 0 && j > 0 ? mat[i - 1][j - 1] : 0;
            mat[i][j] = diff[i][j] + up + left - diagonal;
        }
    }
    return mat;
};
