/**
 * @param {number} num
 * @return {number}
 */
var largestInteger = function(num) {
    const digits = String(num).split('').map(Number);
    const even = digits.filter(d => d % 2 === 0).sort((a, b) => b - a);
    const odd = digits.filter(d => d % 2 === 1).sort((a, b) => b - a);
    let ei = 0, oi = 0, res = '';
    for (const d of digits) res += (d % 2 === 0) ? even[ei++] : odd[oi++];
    return Number(res);
};
