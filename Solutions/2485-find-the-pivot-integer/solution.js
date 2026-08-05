/**
 * @param {number} n
 * @return {number}
 */
var pivotInteger = function(n) {
    const total = n * (n + 1) / 2;
    const x = Math.round(Math.sqrt(total));
    return x * x === total ? x : -1;
};
