// dp[i] (1-indexed fruit i): buying i covers i+1..2i free. dp[i] = prices[i-1] +
// backwards O(n^2), n <= 1000
/**
 * @param {number[]} prices
 * @return {number}
 */
var minimumCoins = function (prices) {
  const n = prices.length;
  const dp = new Array(n + 2).fill(Infinity); // dp[i]: min coins if we buy fruit i (must cover i..n)
  for (let i = n; i >= 1; i--) {
    if (2 * i >= n) {
      dp[i] = prices[i - 1];
    } else {
      let best = Infinity;
      for (let j = i + 1; j <= 2 * i + 1 && j <= n; j++) best = Math.min(best, dp[j]);
      dp[i] = prices[i - 1] + best;
    }
  }
  return dp[1];
};
