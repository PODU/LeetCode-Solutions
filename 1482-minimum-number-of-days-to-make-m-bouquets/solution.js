/**
 * @param {number[]} bloomDay
 * @param {number} m
 * @param {number} k
 * @return {number}
 */
var minDays = function(bloomDay, m, k) {
    const n = bloomDay.length;
    if (m * k > n) return -1;
    const canMake = d => {
        let bouquets = 0, run = 0;
        for (let i = 0; i < n; i++) {
            if (bloomDay[i] <= d) {
                if (++run === k) { bouquets++; run = 0; }
                if (bouquets >= m) return true;
            } else run = 0;
        }
        return false;
    };
    let lo = 1, hi = 0;
    for (const d of bloomDay) if (d > hi) hi = d;
    while (lo < hi) {
        const mid = (lo + hi) >>> 1;
        if (canMake(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
