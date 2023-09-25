/**
 * @param {number[]} arr
 * @return {number}
 */
var findLucky = function(arr) {
    const counts = new Map();
    for (const v of arr) counts.set(v, (counts.get(v) || 0) + 1);

    let best = -1;
    for (const [value, count] of counts) {
        if (value === count && value > best) best = value;
    }
    return best;
};
