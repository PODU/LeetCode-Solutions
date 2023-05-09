/**
 * @param {number} n
 * @return {number}
 */
var numDupDigitsAtMostN = function(n) {
    const digits = String(n).split('').map(Number);
    const len = digits.length;

    // permutations: m choices falling k slots: m * (m-1) * ... (k terms)
    const perm = (m, k) => {
        let r = 1;
        for (let i = 0; i < k; i++) r *= m - i;
        return r;
    };

    let distinct = 0;
    for (let l = 1; l < len; l++) {
        distinct += 9 * perm(9, l - 1);
    }

    const used = new Array(10).fill(false);
    for (let i = 0; i < len; i++) {
        const start = i === 0 ? 1 : 0;
        for (let d = start; d < digits[i]; d++) {
            if (used[d]) continue;
            distinct += perm(10 - i - 1, len - i - 1);
        }
        if (used[digits[i]]) break;
        used[digits[i]] = true;
        if (i === len - 1) distinct++; // n itself has all distinct digits
    }

    return n - distinct;
};
