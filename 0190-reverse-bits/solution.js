/**
 * @param {number} n - a positive integer (treated as 32 bits)
 * @return {number} - a positive integer (the reversed bits)
 */
var reverseBits = function(n) {
    let result = 0;
    for (let i = 0; i < 32; i++) {
        result = (result << 1) | (n & 1);
        n >>>= 1;
    }
    return result >>> 0;
};
