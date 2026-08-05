/**
 * @param {number[]} prices
 * @param {number} fee
 * @return {number}
 */
var maxProfit = function(prices, fee) {
    var cash = 0;
    var hold = -prices[0];

    for (var i = 1; i < prices.length; i++) {
        var price = prices[i];
        cash = Math.max(cash, hold + price - fee);
        hold = Math.max(hold, cash - price);
    }

    return cash;
};
