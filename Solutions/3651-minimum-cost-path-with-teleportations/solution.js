// you jump into cell (x,y) from any cell with grid value >= grid[x][y] at cost 0; compute that per cell via
// a running minimum over cells sorted by grid value (descending), then relax right/down again. The answer
// is the best destination value over t = 0..k. O(k * m * n + m*n log(m*n))
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var minCost = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const cells = [];
  for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) cells.push([grid[i][j], i, j]);
  cells.sort((a, b) => b[0] - a[0]); // descending by value

  const INF = Infinity;
  const relax = (dp) => {
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        if (i === 0 && j === 0) continue;
        let best = INF;
        if (i > 0) best = Math.min(best, dp[i - 1][j]);
        if (j > 0) best = Math.min(best, dp[i][j - 1]);
        if (best !== INF) dp[i][j] = Math.min(dp[i][j], best + grid[i][j]);
      }
    }
  };

  let dp = Array.from({ length: m }, () => new Array(n).fill(INF));
  dp[0][0] = 0;
  relax(dp);
  let ans = dp[m - 1][n - 1];

  for (let t = 1; t <= k; t++) {
    // teleport-in value per cell = min dp over cells with grid value >= this cell's value
    const telIn = Array.from({ length: m }, () => new Array(n).fill(INF));
    let idx = 0, runMin = INF;
    while (idx < cells.length) {
      const v = cells[idx][0];
      let j2 = idx;
      // add all cells of this value to running min first (>= includes equals)
      while (j2 < cells.length && cells[j2][0] === v) { runMin = Math.min(runMin, dp[cells[j2][1]][cells[j2][2]]); j2++; }
      for (let p = idx; p < j2; p++) telIn[cells[p][1]][cells[p][2]] = runMin;
      idx = j2;
    }
    const ndp = Array.from({ length: m }, () => new Array(n).fill(INF));
    for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) ndp[i][j] = Math.min(dp[i][j], telIn[i][j]);
    relax(ndp);
    dp = ndp;
    ans = Math.min(ans, dp[m - 1][n - 1]);
  }
  return ans;
};
