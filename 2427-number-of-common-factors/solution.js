/**
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var commonFactors = function(a, b) {
    const gcd = (x, y) => { while (y) { [x, y] = [y, x % y]; } return x; };
    const g = gcd(a, b);
    let count = 0;
    for (let d = 1; d * d <= g; d++) {
        if (g % d === 0) count += (d * d === g) ? 1 : 2;
    }
    return count;
};
