// for each cell, count distinct values on the up-left and down-right diagonal
// segments and take the absolute difference. O(m*n*(m+n))
/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var differenceOfDistinctValues = function (grid) {
  const m = grid.length, n = grid[0].length;
  const ans = Array.from({ length: m }, () => new Array(n).fill(0));
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      const up = new Set();
      for (let k = 1; r - k >= 0 && c - k >= 0; k++) up.add(grid[r - k][c - k]);
      const down = new Set();
      for (let k = 1; r + k < m && c + k < n; k++) down.add(grid[r + k][c + k]);
      ans[r][c] = Math.abs(up.size - down.size);
    }
  }
  return ans;
};
