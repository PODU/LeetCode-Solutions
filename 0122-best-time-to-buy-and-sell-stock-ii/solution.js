/**
 * @param {number[]} prices
 * @return {number}
 */
// best Time to Buy and Sell Stock II — unlimited transactions
var maxProfit = function(prices) {
  let profit = 0;
  for (let i = 1; i < prices.length; i++) {
    const diff = prices[i] - prices[i - 1];
    if (diff > 0) profit += diff;
  }
  return profit;
};
