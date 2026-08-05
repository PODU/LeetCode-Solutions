/**
 * @param {number[]} nums
 * @return {boolean}
 */
var primeSubOperation = function(nums) {
    const LIMIT = 1000;
    const isComposite = new Uint8Array(LIMIT + 1);
    const primes = [];
    for (let p = 2; p <= LIMIT; p++) {
        if (!isComposite[p]) {
            primes.push(p);
            for (let m = p * p; m <= LIMIT; m += p) isComposite[m] = 1;
        }
    }
    const largestPrimeBelow = (x) => {
        let lo = 0, hi = primes.length - 1, res = 0;
        while (lo <= hi) {
            const mid = (lo + hi) >> 1;
            if (primes[mid] < x) { res = primes[mid]; lo = mid + 1; } else hi = mid - 1;
        }
        return res;
    };

    let prev = 0;
    for (const num of nums) {
        const p = largestPrimeBelow(num - prev); // keeps num - p > prev
        const val = num - p;
        if (val <= prev) return false;
        prev = val;
    }
    return true;
};
