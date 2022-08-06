/**
 * @param {number} n
 * @return {number}
 */
// interval DP
var getMoneyAmount = function(n) {
  const dp = Array.from({ length: n + 2 }, () => new Array(n + 2).fill(0));

  for (let len = 2; len <= n; len++) {
    for (let i = 1; i + len - 1 <= n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      for (let k = i; k <= j; k++) {
        const left = k - 1 >= i ? dp[i][k - 1] : 0;
        const right = k + 1 <= j ? dp[k + 1][j] : 0;
        const cost = k + Math.max(left, right);
        if (cost < best) best = cost;
      }
      dp[i][j] = best;
    }
  }
  return dp[1][n];
};
