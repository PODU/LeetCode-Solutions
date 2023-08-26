/**
 * @param {number[][]} mat
 * @return {number[][]}
 */
// bucket cells by r - c, sort each bucket, write back
var diagonalSort = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const diagonals = new Map(); // r - c -> values

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            const key = r - c;
            if (!diagonals.has(key)) diagonals.set(key, []);
            diagonals.get(key).push(mat[r][c]);
        }
    }
    for (const values of diagonals.values()) {
        values.sort((a, b) => b - a); // pop() serves ascending
    }
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            mat[r][c] = diagonals.get(r - c).pop();
        }
    }
    return mat;
};
