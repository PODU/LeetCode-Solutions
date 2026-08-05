// rectangle ending at (i,j) with sum = pre[i+1][j+1]. Count those with sum <= k
// O(m*n)
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var countSubmatrices = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const pre = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  let c = 0;
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    pre[i + 1][j + 1] = grid[i][j] + pre[i][j + 1] + pre[i + 1][j] - pre[i][j];
    if (pre[i + 1][j + 1] <= k) c++;
  }
  return c;
};
