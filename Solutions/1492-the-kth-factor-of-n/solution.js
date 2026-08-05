/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
var kthFactor = function(n, k) {
    const small = [];
    let i = 1;
    for (; i * i <= n; i++) {
        if (n % i === 0) {
            small.push(i);
            if (small.length === k) return i;
        }
    }
    i--; // largest tried divisor
    // skip the square root's mirror when n is a perfect square
    let idx = small.length - (i * i === n ? 2 : 1);
    for (; idx >= 0; idx--) {
        if (--k === small.length) return n / small[idx];
    }
    return -1;
};
