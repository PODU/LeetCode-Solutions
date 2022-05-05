/**
 * @param {number} rowIndex
 * @return {number[]}
 */
var getRow = function(rowIndex) {
  const row = new Array(rowIndex + 1).fill(1);
  for (let r = 2; r <= rowIndex; r++) {
    for (let c = r - 1; c >= 1; c--) {
      row[c] += row[c - 1];
    }
  }
  return row;
};
