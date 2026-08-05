/**
 * @param {string} s
 * @return {number}
 */
// total ones, then sweep split points tracking left zeros and
var maxScore = function(s) {
    let ones = 0;
    for (const ch of s) if (ch === '1') ones++;

    let best = 0;
    let zerosLeft = 0;
    let onesLeft = 0;
    for (let i = 0; i < s.length - 1; i++) {
        if (s[i] === '0') zerosLeft++;
        else onesLeft++;
        best = Math.max(best, zerosLeft + ones - onesLeft);
    }
    return best;
};
