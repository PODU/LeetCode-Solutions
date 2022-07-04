/**
 * @param {number} n
 * @return {boolean}
 */
// `n` must be positive. Repeatedly divide out the factors 2, 3, and 5
var isUgly = function(n) {
    if (n <= 0) return false;

    for (const factor of [2, 3, 5]) {
        while (n % factor === 0) {
            n /= factor;
        }
    }

    return n === 1;
};
