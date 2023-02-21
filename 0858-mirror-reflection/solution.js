/**
 * @param {number} p
 * @param {number} q
 * @return {number}
 */
var mirrorReflection = function(p, q) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    const g = gcd(p, q);
    const m = q / g; // vertical room crossings
    const n = p / g; // horizontal room crossings

    if (n % 2 === 1) {
        return m % 2 === 1 ? 1 : 0;
    }
    return 2; // n even forces m odd (coprime)
};
