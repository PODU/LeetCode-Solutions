/**
 * @param {number} n
 * @return {string[]}
 */
var simplifiedFractions = function(n) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const out = [];
    for (let den = 2; den <= n; den++) {
        for (let num = 1; num < den; num++) {
            if (gcd(num, den) === 1) out.push(num + '/' + den);
        }
    }
    return out;
};
