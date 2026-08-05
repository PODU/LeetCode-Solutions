/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var findPeakGrid = function(mat) {
    const m = mat.length, n = mat[0].length;
    let lo = 0, hi = n - 1;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        // row of the maximum in column mid
        let bestRow = 0;
        for (let i = 1; i < m; i++) if (mat[i][mid] > mat[bestRow][mid]) bestRow = i;
        const val = mat[bestRow][mid];
        const left = mid > 0 ? mat[bestRow][mid - 1] : -1;
        const right = mid < n - 1 ? mat[bestRow][mid + 1] : -1;
        if (val > left && val > right) return [bestRow, mid];
        if (left > val) hi = mid - 1; else lo = mid + 1;
    }
    return [-1, -1];
};
