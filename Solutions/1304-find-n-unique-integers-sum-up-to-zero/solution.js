/**
 * @param {number} n
 * @return {number[]}
 */
var sumZero = function(n) {
    const out = [];
    for (let i = 1; i <= n >> 1; i++) {
        out.push(i, -i);
    }
    if (n % 2 === 1) out.push(0);
    return out;
};
