/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    var hold = -Infinity;
    var sold = 0;
    var rest = 0;

    for (var i = 0; i < prices.length; i++) {
        var price = prices[i];
        var prevSold = sold;
        hold = Math.max(hold, rest - price);
        sold = hold + price;
        rest = Math.max(rest, prevSold);
    }

    return Math.max(sold, rest);
};
