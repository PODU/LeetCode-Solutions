/**
 * @param {string} text
 * @return {number}
 */
var longestDecomposition = function(text) {
    let count = 0;
    let lo = 0, hi = text.length - 1;
    let len = 1;

    while (lo + len - 1 < hi - len + 1) {
        if (text.slice(lo, lo + len) === text.slice(hi - len + 1, hi + 1)) {
            count += 2;
            lo += len;
            hi -= len;
            len = 1;
        } else {
            len++;
        }
    }
    if (lo <= hi) count++; // unmatched middle chunk
    return count;
};
