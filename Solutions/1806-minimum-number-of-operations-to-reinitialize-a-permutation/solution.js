/**
 * @param {number} n
 * @return {number}
 */
var reinitializePermutation = function(n) {
    // where does the value currently at position p move to after one operation?
    const next = (p) => (p < n / 2) ? 2 * p : 2 * p - n + 1;
    let ops = 0, p = 1;
    do { p = next(p); ops++; } while (p !== 1);
    return ops;
};
