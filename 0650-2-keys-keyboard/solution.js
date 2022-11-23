/**
 * @param {number} n
 * @return {number}
 */
var minSteps = function(n) {
    let steps = 0;
    for (let p = 2; p * p <= n; p++) {
        while (n % p === 0) {
            steps += p;
            n /= p;
        }
    }
    if (n > 1) steps += n; // remaining prime factor
    return steps;
};
