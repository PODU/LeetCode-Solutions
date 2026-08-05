/**
 * @param {number[]} arr
 * @param {number[][]} mat
 * @return {number}
 */
var firstCompleteIndex = function (arr, mat) {
  const m = mat.length, n = mat[0].length;
  const pos = new Map();
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++) pos.set(mat[r][c], [r, c]);
  const rowCnt = new Array(m).fill(n);
  const colCnt = new Array(n).fill(m);
  for (let i = 0; i < arr.length; i++) {
    const [r, c] = pos.get(arr[i]);
    if (--rowCnt[r] === 0 || --colCnt[c] === 0) return i;
  }
  return -1;
};
