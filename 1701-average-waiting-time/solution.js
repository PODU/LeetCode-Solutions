/**
 * @param {number[][]} customers
 * @return {number}
 */
var averageWaitingTime = function(customers) {
    let finish = 0, totalWait = 0;
    for (const [arrival, time] of customers) {
        finish = Math.max(finish, arrival) + time;
        totalWait += finish - arrival;
    }
    return totalWait / customers.length;
};
