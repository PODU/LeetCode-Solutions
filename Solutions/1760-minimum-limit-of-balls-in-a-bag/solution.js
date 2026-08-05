/**
 * @param {number[]} nums
 * @param {number} maxOperations
 * @return {number}
 */
var minimumSize = function(nums, maxOperations) {
    let lo = 1, hi = 0;
    for (const b of nums) if (b > hi) hi = b;

    const feasible = (mid) => {
        let ops = 0;
        for (const b of nums) {
            ops += Math.ceil(b / mid) - 1;
            if (ops > maxOperations) return false;
        }
        return ops <= maxOperations;
    };

    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (feasible(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
