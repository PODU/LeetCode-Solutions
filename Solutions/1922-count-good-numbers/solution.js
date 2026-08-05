/**
 * @param {number} n
 * @return {number}
 */
var countGoodNumbers = function(n) {
    const MOD = 1000000007n;
    const modpow = (base, exp) => {
        base %= MOD;
        let r = 1n;
        while (exp > 0n) {
            if (exp & 1n) r = (r * base) % MOD;
            base = (base * base) % MOD;
            exp >>= 1n;
        }
        return r;
    };
    const N = BigInt(n);
    const even = (N + 1n) / 2n;   // ceil(n/2)
    const odd = N / 2n;           // floor(n/2)
    return Number((modpow(5n, even) * modpow(4n, odd)) % MOD);
};
