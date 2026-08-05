/**
 * @param {string} s
 * @return {string}
 */
// the alphabet is small, so for each starting index expand to the
var longestNiceSubstring = function(s) {
    const n = s.length;
    let bestStart = 0, bestLen = 0;
    for (let i = 0; i < n; i++) {
        let lower = 0, upper = 0;
        for (let j = i; j < n; j++) {
            const c = s.charCodeAt(j);
            if (c >= 97) lower |= 1 << (c - 97);
            else upper |= 1 << (c - 65);
            if (lower === upper && j - i + 1 > bestLen) {
                bestLen = j - i + 1;
                bestStart = i;
            }
        }
    }
    return s.substr(bestStart, bestLen);
};
