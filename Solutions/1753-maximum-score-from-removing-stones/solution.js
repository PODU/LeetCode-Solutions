/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var maximumScore = function(a, b, c) {
    const total = a + b + c;
    const max = Math.max(a, b, c);
    const rest = total - max;
    if (max >= rest) return rest;
    return Math.floor(total / 2);
};
