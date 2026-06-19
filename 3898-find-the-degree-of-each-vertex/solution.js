/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var findDegrees = function (matrix) {
  return matrix.map(row => row.reduce((a, b) => a + b, 0));
};
