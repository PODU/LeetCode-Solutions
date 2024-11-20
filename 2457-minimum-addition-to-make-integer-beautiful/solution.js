/**
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
// to shrink the digit sum cheaply, round n up to the next multiple of a growing power of
var makeIntegerBeautiful = function(n, target) {
    const digitSum = (x) => { let s = 0; while (x > 0n) { s += Number(x % 10n); x /= 10n; } return s; };
    const orig = BigInt(n);
    if (digitSum(orig) <= target) return 0;
    let place = 1n, val = orig;
    while (digitSum(val) > target) {
        place *= 10n;
        val = (orig / place + 1n) * place; // round up to next multiple of `place`
    }
    return Number(val - orig);
};
