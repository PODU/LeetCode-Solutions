// the conditions force every column to be uniform and adjacent columns to differ
// dp[col-1][u]. O(n * 10 * 10)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var minimumOperations = function (grid) {
  const m = grid.length, n = grid[0].length;
  const cnt = Array.from({ length: n }, () => new Array(10).fill(0));
  for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) cnt[j][grid[i][j]]++;
  let prev = new Array(10);
  for (let v = 0; v < 10; v++) prev[v] = m - cnt[0][v];
  for (let j = 1; j < n; j++) {
    const cur = new Array(10);
    for (let v = 0; v < 10; v++) {
      let best = Infinity;
      for (let u = 0; u < 10; u++) if (u !== v && prev[u] < best) best = prev[u];
      cur[v] = (m - cnt[j][v]) + best;
    }
    prev = cur;
  }
  return Math.min(...prev);
};
