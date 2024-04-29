/**
 * @param {string} s
 * @return {boolean}
 */
// count each letter's frequency, then verify every non-zero count
var areOccurrencesEqual = function(s) {
    const freq = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) freq[s.charCodeAt(i) - 97]++;
    let target = 0;
    for (const f of freq) {
        if (f === 0) continue;
        if (target === 0) target = f;
        else if (f !== target) return false;
    }
    return true;
};
