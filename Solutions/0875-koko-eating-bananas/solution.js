/**
 * @param {number[]} piles
 * @param {number} h
 * @return {number}
 */
var minEatingSpeed = function(piles, h) {
    let lo = 1;
    let hi = 0;
    for (const p of piles) hi = Math.max(hi, p);

    const hoursAt = (k) => {
        let hours = 0;
        for (const p of piles) hours += Math.ceil(p / k);
        return hours;
    };

    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (hoursAt(mid) <= h) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
