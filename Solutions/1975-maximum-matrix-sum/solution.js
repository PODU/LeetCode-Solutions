/**
 * @param {number[][]} matrix
 * @return {number}
 */
var maxMatrixSum = function(matrix) {
    let sum = 0, neg = 0, minAbs = Infinity;
    for (const row of matrix) {
        for (const v of row) {
            const a = Math.abs(v);
            sum += a;
            if (v < 0) neg++;
            if (a < minAbs) minAbs = a;
        }
    }
    return neg % 2 === 0 ? sum : sum - 2 * minAbs;
};
