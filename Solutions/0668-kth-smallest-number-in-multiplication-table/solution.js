/**
 * @param {number} m
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var findKthNumber = function(m, n, k) {
    const countLE = (v) => {
        let total = 0;
        for (let i = 1; i <= m; i++) {
            total += Math.min(Math.floor(v / i), n);
        }
        return total;
    };

    let lo = 1;
    let hi = m * n;
    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (countLE(mid) >= k) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};
