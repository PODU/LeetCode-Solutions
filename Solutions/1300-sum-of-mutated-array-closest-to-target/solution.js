/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var findBestValue = function(arr, target) {
    const cappedSum = (value) => {
        let sum = 0;
        for (const v of arr) sum += Math.min(v, value);
        return sum;
    };

    let lo = 0, hi = Math.max(...arr);
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (cappedSum(mid) >= target) hi = mid; else lo = mid + 1;
    }

    const above = Math.abs(cappedSum(lo) - target);
    const below = Math.abs(cappedSum(lo - 1) - target);
    return below <= above ? lo - 1 : lo;
};
