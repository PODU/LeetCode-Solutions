/**
 * @param {number[]} ranks
 * @param {number} cars
 * @return {number}
 */
// in time t a rank-r mechanic can repair floor(sqrt(t / r)) cars (since r*n^2 <= t). The
var repairCars = function(ranks, cars) {
    const freq = new Array(101).fill(0);
    let minRank = 100;
    for (const r of ranks) { freq[r]++; if (r < minRank) minRank = r; }
    const canFinish = (t) => {
        let total = 0;
        for (let r = 1; r <= 100; r++) {
            if (freq[r]) total += freq[r] * Math.floor(Math.sqrt(t / r));
            if (total >= cars) return true;
        }
        return total >= cars;
    };
    let lo = 1, hi = minRank * cars * cars;
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (canFinish(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
