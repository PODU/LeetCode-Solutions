/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var luckyNumbers = function(matrix) {
    const rowMins = matrix.map(row => Math.min(...row));
    const colMaxes = matrix[0].map((_, c) =>
        Math.max(...matrix.map(row => row[c])));

    const out = [];
    for (let r = 0; r < matrix.length; r++) {
        for (let c = 0; c < matrix[0].length; c++) {
            if (matrix[r][c] === rowMins[r] && matrix[r][c] === colMaxes[c]) {
                out.push(matrix[r][c]);
            }
        }
    }
    return out;
};
