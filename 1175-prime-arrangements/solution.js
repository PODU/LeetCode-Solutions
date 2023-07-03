/**
 * @param {number} n
 * @return {number}
 */
var numPrimeArrangements = function(n) {
    const MOD = 1000000007n;
    const isComposite = new Uint8Array(n + 1);
    let primes = 0;
    for (let i = 2; i <= n; i++) {
        if (!isComposite[i]) {
            primes++;
            for (let j = i * i; j <= n; j += i) isComposite[j] = 1;
        }
    }

    const factorialMod = (k) => {
        let r = 1n;
        for (let i = 2n; i <= BigInt(k); i++) r = (r * i) % MOD;
        return r;
    };

    return Number((factorialMod(primes) * factorialMod(n - primes)) % MOD);
};
