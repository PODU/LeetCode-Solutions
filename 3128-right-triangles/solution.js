// A right triangle is a corner cell sharing its row with one other 1 and its
// (rowCount[i]-1)*(colCount[j]-1) triangles. O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var numberOfRightTriangles = function (grid) {
  const m = grid.length, n = grid[0].length;
  const rc = new Array(m).fill(0), cc = new Array(n).fill(0);
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (grid[i][j]) { rc[i]++; cc[j]++; }
  let ans = 0;
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (grid[i][j]) ans += (rc[i] - 1) * (cc[j] - 1);
  return ans;
};
