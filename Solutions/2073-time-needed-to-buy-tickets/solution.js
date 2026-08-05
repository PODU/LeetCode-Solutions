/**
 * @param {number[]} tickets
 * @param {number} k
 * @return {number}
 */
var timeRequiredToBuy = function(tickets, k) {
    let t = 0;
    for (let i = 0; i < tickets.length; i++) {
        t += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return t;
};
