// knapsack: paying for wall i covers (time[i]+1) walls (itself + time[i] the free
/**
 * @param {number[]} cost
 * @param {number[]} time
 * @return {number}
 */
var paintWalls = function (cost, time) {
  const n = cost.length;
  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let j = n; j > 0; j--) {
      const prev = Math.max(0, j - time[i] - 1);
      if (dp[prev] + cost[i] < dp[j]) dp[j] = dp[prev] + cost[i];
    }
  }
  return dp[n];
};
