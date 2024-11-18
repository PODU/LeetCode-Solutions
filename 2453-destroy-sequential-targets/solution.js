/**
 * @param {number[]} nums
 * @param {number} space
 * @return {number}
 */
var destroyTargets = function(nums, space) {
    const count = new Map(), minVal = new Map();
    for (const x of nums) {
        const r = x % space;
        count.set(r, (count.get(r) || 0) + 1);
        minVal.set(r, Math.min(minVal.has(r) ? minVal.get(r) : Infinity, x));
    }
    let best = -1, bestCount = 0;
    for (const [r, c] of count) {
        const mv = minVal.get(r);
        if (c > bestCount || (c === bestCount && mv < best)) { bestCount = c; best = mv; }
    }
    return best;
};
