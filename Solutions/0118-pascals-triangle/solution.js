/**
 * @param {number} numRows
 * @return {number[][]}
 */
var generate = function(numRows) {
  const triangle = [];
  for (let r = 0; r < numRows; r++) {
    const row = new Array(r + 1).fill(1);
    const prev = triangle[r - 1];
    for (let c = 1; c < r; c++) {
      row[c] = prev[c - 1] + prev[c];
    }
    triangle.push(row);
  }
  return triangle;
};
