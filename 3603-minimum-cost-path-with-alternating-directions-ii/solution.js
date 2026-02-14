// moving on. Thus the total is the sum of entry costs of every cell on the path plus the wait cost of
// every cell except the start and the destination. dp[i][j] = min cost to have entered (i,j) with all
/**
 * @param {number} m
 * @param {number} n
 * @param {number[][]} waitCost
 * @return {number}
 */
var minCost = function (m, n, waitCost) {
  const dp = new Float64Array(m * n).fill(Infinity);
  dp[0] = 1; // entry cost of (0,0) = 1
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      if (i === 0 && j === 0) continue;
      const entry = (i + 1) * (j + 1);
      let best = Infinity;
      if (i > 0) {
        const w = (i - 1 === 0 && j === 0) ? 0 : waitCost[i - 1][j];
        best = Math.min(best, dp[(i - 1) * n + j] + w + entry);
      }
      if (j > 0) {
        const w = (i === 0 && j - 1 === 0) ? 0 : waitCost[i][j - 1];
        best = Math.min(best, dp[i * n + (j - 1)] + w + entry);
      }
      dp[i * n + j] = best;
    }
  }
  return dp[m * n - 1];
};
