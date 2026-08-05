/**
 * @param {number[]} rungs
 * @param {number} dist
 * @return {number}
 */
var addRungs = function(rungs, dist) {
    let added = 0, prev = 0;
    for (const r of rungs) {
        const gap = r - prev;
        if (gap > dist) added += Math.ceil(gap / dist) - 1;
        prev = r;
    }
    return added;
};
