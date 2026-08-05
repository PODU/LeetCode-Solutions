/**
 * @param {number[]} time
 * @param {number} totalTrips
 * @return {number}
 */
// the number of trips completed by time T is monotonic in T, so binary
var minimumTime = function(time, totalTrips) {
    let mn = Infinity;
    for (const t of time) if (t < mn) mn = t;
    let lo = 1, hi = mn * totalTrips;
    const trips = (T) => {
        let s = 0;
        for (const t of time) { s += Math.floor(T / t); if (s >= totalTrips) return s; }
        return s;
    };
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (trips(mid) >= totalTrips) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
