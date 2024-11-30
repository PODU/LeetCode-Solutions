/**
 * @param {string} customers
 * @return {number}
 */
// closing at hour 0 penalizes every 'Y' (all-closed). Sweep the closing hour left to
var bestClosingTime = function(customers) {
    let penalty = 0;
    for (const c of customers) if (c === 'Y') penalty++; // closing at 0
    let best = penalty, bestHour = 0, cur = penalty;
    for (let i = 0; i < customers.length; i++) {
        cur += customers[i] === 'Y' ? -1 : 1;
        if (cur < best) { best = cur; bestHour = i + 1; }
    }
    return bestHour;
};
