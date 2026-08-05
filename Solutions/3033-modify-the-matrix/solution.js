// replace each -1 with the maximum value of its column. O(m*n)
/**
 * @param {number[][]} matrix
 * @return {number[][]}
 */
var modifiedMatrix = function (matrix) {
  const m = matrix.length, n = matrix[0].length;
  const colMax = new Array(n).fill(-Infinity);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (matrix[i][j] > colMax[j]) colMax[j] = matrix[i][j];
  const res = matrix.map(r => r.slice());
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (res[i][j] === -1) res[i][j] = colMax[j];
  return res;
};
