/**
 * @param {number[]} nums
 * @return {number}
 */
var deleteAndEarn = function(nums) {
    if (nums.length === 0) return 0;

    const points = new Map();
    for (const v of nums) {
        points.set(v, (points.get(v) || 0) + v);
    }

    const values = Array.from(points.keys()).sort((a, b) => a - b);

    let avoid = 0; // best total not taking the previous value
    let using = 0; // best total taking the previous value
    let prev = null;

    for (const v of values) {
        const gain = points.get(v);
        if (prev !== null && v === prev + 1) {
            const take = avoid + gain;
            const skip = Math.max(avoid, using);
            avoid = skip;
            using = take;
        } else {
            // gap (or first value): free to add on top of the best so far
            const best = Math.max(avoid, using);
            avoid = best;
            using = best + gain;
        }
        prev = v;
    }

    return Math.max(avoid, using);
};
