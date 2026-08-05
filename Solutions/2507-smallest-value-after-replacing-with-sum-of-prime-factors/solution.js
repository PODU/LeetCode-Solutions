/**
 * @param {number} n
 * @return {number}
 */
var smallestValue = function(n) {
    const sopf = (x) => {
        let sum = 0;
        for (let p = 2; p * p <= x; p++) {
            while (x % p === 0) { sum += p; x /= p; }
        }
        if (x > 1) sum += x;
        return sum;
    };
    while (true) {
        const next = sopf(n);
        if (next === n) return n;
        n = next;
    }
};
