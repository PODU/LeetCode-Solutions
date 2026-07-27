// |grid[r][j] - grid[r][i]| <= limit for every row r (adjacency only constrains
// consecutive kept columns). O(n^2 * m) = 250^3 worst case with early exits
/**
 * @param {number[][]} grid
 * @param {number} limit
 * @return {number}
 */
var maxConsistentColumns = function (grid, limit) {
  const m = grid.length, n = grid[0].length;
  const dp = new Int32Array(n).fill(1);
  let best = 1;
  for (let j = 1; j < n; j++) {
    for (let i = 0; i < j; i++) {
      if (dp[i] + 1 <= dp[j]) continue;
      let ok = true;
      for (let r = 0; r < m; r++) {
        const d = grid[r][j] - grid[r][i];
        if (d > limit || d < -limit) { ok = false; break; }
      }
      if (ok) dp[j] = dp[i] + 1;
    }
    if (dp[j] > best) best = dp[j];
  }
  return best;
};
