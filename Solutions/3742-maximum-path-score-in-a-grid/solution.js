// dp[j][c] = max score at (i,j) with total cost exactly c; roll rows
/**
 * @param {number[][]} grid
 * @param {number} k
 * @return {number}
 */
var maxPathScore = function (grid, k) {
  const m = grid.length, n = grid[0].length;
  const C = Math.min(k, m + n - 1);
  const W = C + 1;
  const NEG = -1e15;
  let dp = new Float64Array(n * W).fill(NEG);
  const cost0 = grid[0][0] === 0 ? 0 : 1;
  if (cost0 <= C) dp[0 * W + cost0] = grid[0][0];
  for (let j = 1; j < n; j++) {
    const v = grid[0][j], cc = v === 0 ? 0 : 1;
    for (let c = C; c >= cc; c--) {
      dp[j * W + c] = dp[(j - 1) * W + (c - cc)] > NEG ? dp[(j - 1) * W + (c - cc)] + v : NEG;
    }
    for (let c = cc - 1; c >= 0; c--) dp[j * W + c] = NEG;
  }
  for (let i = 1; i < m; i++) {
    const nx = new Float64Array(n * W).fill(NEG);
    for (let j = 0; j < n; j++) {
      const v = grid[i][j], cc = v === 0 ? 0 : 1;
      for (let c = cc; c <= C; c++) {
        let best = dp[j * W + (c - cc)]; // from up
        if (j > 0 && nx[(j - 1) * W + (c - cc)] > best) best = nx[(j - 1) * W + (c - cc)]; // from left
        nx[j * W + c] = best > NEG ? best + v : NEG;
      }
    }
    dp = nx;
  }
  let ans = -1;
  for (let c = 0; c <= C; c++) {
    const s = dp[(n - 1) * W + c];
    if (s > NEG && s > ans) ans = s;
  }
  return ans;
};
