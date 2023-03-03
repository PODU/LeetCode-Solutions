/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
// binary search on the value x. Count of magical numbers <= x is
var nthMagicalNumber = function(n, a, b) {
    const MOD = 1000000007;
    const gcd = (x, y) => y === 0 ? x : gcd(y, x % y);
    const l = a / gcd(a, b) * b; // lcm, up to 1.6e9 — exact in doubles

    const count = (x) => Math.floor(x / a) + Math.floor(x / b) - Math.floor(x / l);

    let lo = 1;
    let hi = n * Math.min(a, b); // <= 4e13 < 2^53, exact
    while (lo < hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (count(mid) >= n) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo % MOD;
};
