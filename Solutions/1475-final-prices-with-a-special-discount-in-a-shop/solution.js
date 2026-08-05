/**
 * @param {number[]} prices
 * @return {number[]}
 */
// monotonic increasing stack of indices; when a smaller-or-equal
var finalPrices = function(prices) {
    const res = [...prices];
    const stack = [];
    for (let i = 0; i < prices.length; i++) {
        while (stack.length && prices[stack[stack.length - 1]] >= prices[i]) {
            res[stack.pop()] -= prices[i];
        }
        stack.push(i);
    }
    return res;
};
