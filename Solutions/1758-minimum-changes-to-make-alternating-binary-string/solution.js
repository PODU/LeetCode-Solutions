/**
 * @param {string} s
 * @return {number}
 */
var minOperations = function(s) {
    const n = s.length;
    let mismatchStart0 = 0;
    for (let i = 0; i < n; i++) {
        const expected = (i % 2 === 0) ? '0' : '1';
        if (s[i] !== expected) mismatchStart0++;
    }
    return Math.min(mismatchStart0, n - mismatchStart0);
};
