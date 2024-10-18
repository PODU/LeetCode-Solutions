/**
 * @param {string} s
 * @return {number}
 */
var secondsToRemoveOccurrences = function(s) {
    let zeros = 0, t = 0;
    for (const ch of s) {
        if (ch === '0') zeros++;
        else if (zeros > 0) t = Math.max(t + 1, zeros);
    }
    return t;
};
