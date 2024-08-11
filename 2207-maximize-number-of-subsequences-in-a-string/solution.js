/**
 * @param {string} text
 * @param {string} pattern
 * @return {number}
 */
var maximumSubsequenceCount = function(text, pattern) {
    const a = pattern[0], b = pattern[1];
    let cntA = 0, cntB = 0, base = 0;
    for (const ch of text) {
        if (ch === b) { base += cntA; cntB++; }
        if (ch === a) { cntA++; }
    }
    return base + Math.max(cntA, cntB);
};
