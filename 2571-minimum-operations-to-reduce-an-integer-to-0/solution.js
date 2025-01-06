/**
 * @param {number} n
 * @return {number}
 */
var minOperations = function(n) {
    let ops = 0;
    while (n > 0) {
        if (n % 2 === 0) n /= 2;
        else if (n % 4 === 1) { n -= 1; ops++; }
        else { n += 1; ops++; } // n % 4 === 3
    }
    return ops;
};
