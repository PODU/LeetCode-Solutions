// min over the rectangle [0..i][0..j]; the best predecessor of (i,j) is
// min(mn[i-1][j], mn[i][j-1]). O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var maxScore = function (grid) {
  const m = grid.length, n = grid[0].length, INF = Infinity;
  const mn = Array.from({ length: m }, () => new Array(n).fill(INF));
  let ans = -Infinity;
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
    let best = INF;
    if (i > 0) best = Math.min(best, mn[i - 1][j]);
    if (j > 0) best = Math.min(best, mn[i][j - 1]);
    if (best !== INF) ans = Math.max(ans, grid[i][j] - best);
    mn[i][j] = Math.min(grid[i][j], best);
  }
  return ans;
};
