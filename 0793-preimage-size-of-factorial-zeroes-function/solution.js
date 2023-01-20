/**
 * @param {number} k
 * @return {number}
 */
var preimageSizeFZF = function(k) {
    // count trailing zeros of x! via Legendre's formula for prime 5
    const trailingZeros = (x) => {
        let count = 0;
        let pow = 5;
        while (pow <= x) {
            count += Math.floor(x / pow);
            pow *= 5;
        }
        return count;
    };

    // binary search for the smallest x with trailingZeros(x) === k
    let lo = 0;
    let hi = 5 * (k + 1);

    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (trailingZeros(mid) < k) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }

    return trailingZeros(lo) === k ? 5 : 0;
};
