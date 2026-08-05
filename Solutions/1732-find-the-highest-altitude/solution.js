/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function(gain) {
    let alt = 0, best = 0;
    for (const g of gain) {
        alt += g;
        if (alt > best) best = alt;
    }
    return best;
};
