/**
 * @param {number} n
 * @param {number} start
 * @return {number[]}
 */
// gray code XOR'd with start — Gray code is a cyclic one-bit-step
var circularPermutation = function(n, start) {
    const size = 1 << n;
    const out = new Array(size);
    for (let i = 0; i < size; i++) {
        out[i] = start ^ i ^ (i >> 1);
    }
    return out;
};
