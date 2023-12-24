/**
 * @param {number} n
 * @param {number} k
 * @return {number}
 */
// A stars-and-bars argument shows the count equals C(n + k - 1, 2k)
var numberOfSets = function(n, k) {
    const MOD = 1000000007n;
    const N = n + k;
    const fact = new Array(N + 1);
    fact[0] = 1n;
    for (let i = 1; i <= N; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    const modpow = (b, e) => {
        let r = 1n; b %= MOD;
        while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; }
        return r;
    };
    const inv = x => modpow(x, MOD - 2n);
    // C(n+k-1, 2k)
    const top = n + k - 1, bot = 2 * k;
    if (bot > top) return 0;
    const c = fact[top] * inv(fact[bot]) % MOD * inv(fact[top - bot]) % MOD;
    return Number(c);
};
