/**
 * @param {string[]} digits
 * @param {number} n
 * @return {number}
 */
var atMostNGivenDigitSet = function(digits, n) {
    const s = String(n);
    const L = s.length;
    const d = digits.length;

    const pow = new Array(L + 1).fill(1);
    for (let i = 1; i <= L; i++) pow[i] = pow[i - 1] * d;

    let count = 0;
    for (let len = 1; len < L; len++) count += pow[len];

    for (let i = 0; i < L; i++) {
        let matched = false;
        for (const dg of digits) {
            if (dg < s[i]) {
                count += pow[L - 1 - i];
            } else if (dg === s[i]) {
                matched = true;
            }
        }
        if (!matched) return count;
    }
    return count + 1; // n itself is composed of set digits
};
