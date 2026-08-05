/**
 * @param {string} s
 * @param {number} n
 * @return {boolean}
 */
var queryString = function(s, n) {
    if (n > 2047) return false; // needs all 1024 11-bit values; impossible
    for (let i = n; i > n >> 1; i--) {
        if (!s.includes(i.toString(2))) return false;
    }
    return true;
};
