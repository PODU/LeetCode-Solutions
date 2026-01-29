// all (m-k+1)(n-k+1) windows
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number[][]}
 */
var minAbsDiff = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const ans = Array.from({ length: m - k + 1 }, () => new Array(n - k + 1).fill(0));
  for (let i = 0; i + k <= m; i++) {
    for (let j = 0; j + k <= n; j++) {
      const vals = [];
      for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) vals.push(grid[i + a][j + b]);
      vals.sort((x, y) => x - y);
      let best = Infinity;
      for (let t = 1; t < vals.length; t++) {
        const d = vals[t] - vals[t - 1];
        if (d > 0 && d < best) best = d;
      }
      ans[i][j] = best === Infinity ? 0 : best;
    }
  }
  return ans;
};
