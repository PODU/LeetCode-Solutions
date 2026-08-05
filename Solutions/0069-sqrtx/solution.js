/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function(x) {
    if (x < 2) return x;
    let lo = 1;
    let hi = x;
    let ans = 1;
    while (lo <= hi) {
        const mid = lo + ((hi - lo) >> 1);
        if (mid <= x / mid) {
            ans = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return ans;
};
