/**
 * @param {number} n
 * @return {number}
 */
var subtractProductAndSum = function(n) {
    let product = 1;
    let sum = 0;
    while (n > 0) {
        const d = n % 10;
        product *= d;
        sum += d;
        n = Math.floor(n / 10);
    }
    return product - sum;
};
