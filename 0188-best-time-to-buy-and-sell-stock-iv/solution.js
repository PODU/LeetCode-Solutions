/**
 * @param {number} k
 * @param {number[]} prices
 * @return {number}
 */
// at most k transactions
var maxProfit = function(k, prices) {
  const n = prices.length;
  if (n < 2 || k === 0) return 0;

  // unlimited-transaction case: capture every upward move
  if (k >= Math.floor(n / 2)) {
    let profit = 0;
    for (let i = 1; i < n; i++) {
      if (prices[i] > prices[i - 1]) profit += prices[i] - prices[i - 1];
    }
    return profit;
  }

  const buy = new Array(k + 1).fill(-Infinity);
  const sell = new Array(k + 1).fill(0);

  for (let i = 0; i < n; i++) {
    const price = prices[i];
    for (let j = 1; j <= k; j++) {
      buy[j] = Math.max(buy[j], sell[j - 1] - price);
      sell[j] = Math.max(sell[j], buy[j] + price);
    }
  }

  return sell[k];
};
