/**
 * @param {number} n
 * @return {number}
 */
var alternateDigitSum = function(n) {
    const s = String(n);
    let sum = 0, sign = 1;
    for (const ch of s) { sum += sign * (ch.charCodeAt(0) - 48); sign = -sign; }
    return sum;
};
