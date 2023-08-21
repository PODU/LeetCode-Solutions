/**
 * @param {number} n
 * @return {number[]}
 */
var getNoZeroIntegers = function(n) {
    const noZero = (x) => !String(x).includes('0');
    for (let a = 1; a < n; a++) {
        if (noZero(a) && noZero(n - a)) return [a, n - a];
    }
    return [];
};
