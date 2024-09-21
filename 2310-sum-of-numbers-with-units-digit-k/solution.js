/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
// if we use c numbers each ending in digit k, their sum ends in (c*k) mod 10,
var minimumNumbers = function(num, k) {
    if (num === 0) return 0;
    for (let c = 1; c <= 10; c++) {
        if (c * k <= num && (num - c * k) % 10 === 0) return c;
    }
    return -1;
};
