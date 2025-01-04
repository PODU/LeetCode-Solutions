/**
 * @param {number} num
 * @return {number}
 */
// the maximum comes from mapping the first non-9 digit (all its occurrences) to 9; the
var minMaxDifference = function(num) {
    const s = String(num);
    let maxStr = s;
    for (const ch of s) {
        if (ch !== '9') { maxStr = s.split(ch).join('9'); break; }
    }
    // minimum: replace the leading digit with 0
    const minStr = s.split(s[0]).join('0');
    return Number(maxStr) - Number(minStr);
};
