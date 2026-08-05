/**
 * @param {number[]} customers
 * @param {number} boardingCost
 * @param {number} runningCost
 * @return {number}
 */
var minOperationsMaxProfit = function(customers, boardingCost, runningCost) {
    let waiting = 0, boarded = 0, rotation = 0;
    let profit = 0, maxProfit = 0, bestRotation = -1;
    let i = 0;
    while (i < customers.length || waiting > 0) {
        if (i < customers.length) waiting += customers[i++];
        const board = Math.min(4, waiting);
        waiting -= board;
        boarded += board;
        rotation++;
        profit = boarded * boardingCost - rotation * runningCost;
        if (profit > maxProfit) { maxProfit = profit; bestRotation = rotation; }
    }
    return bestRotation;
};
