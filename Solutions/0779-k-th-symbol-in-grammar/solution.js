/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthGrammar = function(n, k) {
    let x = k - 1;
    let bits = 0;
    while (x > 0) {
        bits ^= (x & 1);
        x >>>= 1;
    }
    return bits;
};
