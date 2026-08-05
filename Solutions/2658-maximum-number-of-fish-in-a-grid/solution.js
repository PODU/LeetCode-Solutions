// flood-fill each water component, sum fish, keep max. O(m*n)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var findMaxFish = function (grid) {
  const m = grid.length, n = grid[0].length;
  let best = 0;
  const dfs = (r, c) => {
    if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] <= 0) return 0;
    let s = grid[r][c];
    grid[r][c] = 0;
    s += dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);
    return s;
  };
  for (let r = 0; r < m; r++)
    for (let c = 0; c < n; c++)
      if (grid[r][c] > 0) best = Math.max(best, dfs(r, c));
  return best;
};
