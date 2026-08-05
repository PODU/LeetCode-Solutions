/**
 * @param {number} n
 * @return {string}
 */
var baseNeg2 = function(n) {
    if (n === 0) return '0';
    let out = '';
    while (n !== 0) {
        const r = n & 1;
        out = r + out;
        n = (n - r) / -2;
    }
    return out;
};
