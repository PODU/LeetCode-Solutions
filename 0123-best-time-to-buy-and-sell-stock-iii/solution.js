/**
 * @param {number[]} prices
 * @return {number}
 */
// best Time to Buy and Sell Stock III — at most two transactions
var maxProfit = function(prices) {
  let buy1 = -Infinity;
  let sell1 = 0;
  let buy2 = -Infinity;
  let sell2 = 0;
  for (const price of prices) {
    if (-price > buy1) buy1 = -price;
    if (buy1 + price > sell1) sell1 = buy1 + price;
    if (sell1 - price > buy2) buy2 = sell1 - price;
    if (buy2 + price > sell2) sell2 = buy2 + price;
  }
  return sell2;
};
