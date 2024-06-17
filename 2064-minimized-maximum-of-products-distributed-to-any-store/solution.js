/**
 * @param {number} n
 * @param {number[]} quantities
 * @return {number}
 */
// the answer is monotonic — if a per-store cap x is feasible, any larger
var minimizedMaximum = function(n, quantities) {
    let hi = 0;
    for (const q of quantities) if (q > hi) hi = q;
    let lo = 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        let need = 0;
        for (const q of quantities) need += Math.ceil(q / mid);
        if (need <= n) hi = mid;
        else lo = mid + 1;
    }
    return lo;
};
