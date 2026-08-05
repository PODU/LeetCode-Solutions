/**
 * @param {number[][]} matrix
 * @param {number} target
 * @return {number}
 */
var numSubmatrixSumTarget = function(matrix, target) {
    const m = matrix.length;
    const n = matrix[0].length;

    const colPrefix = Array.from({ length: m + 1 }, () => new Array(n).fill(0));
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            colPrefix[r + 1][c] = colPrefix[r][c] + matrix[r][c];
        }
    }

    let count = 0;
    for (let top = 0; top < m; top++) {
        for (let bottom = top; bottom < m; bottom++) {
            const seen = new Map([[0, 1]]);
            let run = 0;
            for (let c = 0; c < n; c++) {
                run += colPrefix[bottom + 1][c] - colPrefix[top][c];
                count += seen.get(run - target) || 0;
                seen.set(run, (seen.get(run) || 0) + 1);
            }
        }
    }
    return count;
};
