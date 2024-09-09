/**
 * @param {number[]} capacity
 * @param {number[]} rocks
 * @param {number} additionalRocks
 * @return {number}
 */
// each bag needs capacity[i]-rocks[i] more rocks to fill. Sort those deficits
var maximumBags = function(capacity, rocks, additionalRocks) {
    const deficit = capacity.map((c, i) => c - rocks[i]).sort((a, b) => a - b);
    let count = 0, budget = additionalRocks;
    for (const d of deficit) {
        if (d <= budget) { budget -= d; count++; }
        else break;
    }
    return count;
};
