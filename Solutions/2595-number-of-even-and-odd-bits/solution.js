/**
 * @param {number} n
 * @return {number[]}
 */
var evenOddBit = function(n) {
    let even = 0, odd = 0, idx = 0;
    while (n > 0) {
        if (n & 1) { if (idx % 2 === 0) even++; else odd++; }
        n >>= 1;
        idx++;
    }
    return [even, odd];
};
