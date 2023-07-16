/**
 * @param {number[]} position
 * @return {number}
 */
var minCostToMoveChips = function(position) {
    let even = 0;
    for (const p of position) {
        if (p % 2 === 0) even++;
    }
    return Math.min(even, position.length - even);
};
