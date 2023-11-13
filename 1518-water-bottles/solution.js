/**
 * @param {number} numBottles
 * @param {number} numExchange
 * @return {number}
 */
var numWaterBottles = function(numBottles, numExchange) {
    let total = numBottles, empties = numBottles;
    while (empties >= numExchange) {
        const fresh = Math.floor(empties / numExchange);
        total += fresh;
        empties = fresh + empties % numExchange;
    }
    return total;
};
