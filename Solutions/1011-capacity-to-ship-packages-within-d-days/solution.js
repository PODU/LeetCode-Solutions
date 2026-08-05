/**
 * @param {number[]} weights
 * @param {number} days
 * @return {number}
 */
// binary search capacity between max(weights) and sum(weights);
var shipWithinDays = function(weights, days) {
    let lo = 0, hi = 0;
    for (const w of weights) {
        if (w > lo) lo = w;
        hi += w;
    }

    const daysNeeded = (cap) => {
        let d = 1, load = 0;
        for (const w of weights) {
            if (load + w > cap) {
                d++;
                load = 0;
            }
            load += w;
        }
        return d;
    };

    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (daysNeeded(mid) <= days) hi = mid; else lo = mid + 1;
    }
    return lo;
};
