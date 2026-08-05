/**
 * @param {number[]} prices
 * @return {number}
 */
var getDescentPeriods = function(prices) {
    let total = 1, run = 1;
    for (let i = 1; i < prices.length; i++) {
        run = prices[i] === prices[i - 1] - 1 ? run + 1 : 1;
        total += run;
    }
    return total;
};
