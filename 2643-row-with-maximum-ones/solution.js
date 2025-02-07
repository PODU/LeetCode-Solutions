/**
 * @param {number[][]} mat
 * @return {number[]}
 */
var rowAndMaximumOnes = function(mat) {
    let bestRow = 0, bestCount = 0;
    for (let i = 0; i < mat.length; i++) {
        let ones = 0;
        for (const v of mat[i]) ones += v;
        if (ones > bestCount) { bestCount = ones; bestRow = i; }
    }
    return [bestRow, bestCount];
};
