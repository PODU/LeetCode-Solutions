/**
 * @param {number[]} nums
 * @return {number}
 */
// the distinct primes of the product equal the union of the distinct primes of each
var distinctPrimeFactors = function(nums) {
    const primes = new Set();
    for (let x of nums) {
        for (let p = 2; p * p <= x; p++) {
            if (x % p === 0) { primes.add(p); while (x % p === 0) x /= p; }
        }
        if (x > 1) primes.add(x);
    }
    return primes.size;
};
