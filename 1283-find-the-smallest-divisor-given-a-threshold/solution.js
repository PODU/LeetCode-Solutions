/**
 * @param {number[]} nums
 * @param {number} threshold
 * @return {number}
 */
var smallestDivisor = function(nums, threshold) {
    let lo = 1, hi = Math.max(...nums);
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        let sum = 0;
        for (const v of nums) sum += Math.ceil(v / mid);
        if (sum <= threshold) hi = mid; else lo = mid + 1;
    }
    return lo;
};
