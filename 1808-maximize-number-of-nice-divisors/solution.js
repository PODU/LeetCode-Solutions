/**
 * @param {number} primeFactors
 * @return {number}
 */
var maxNiceDivisors = function(primeFactors) {
    const MOD = 1000000007n;
    const p = primeFactors;
    if (p === 1) return 1;
    const modpow = (b, e) => { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };

    const q = Math.floor(p / 3), r = p % 3;
    let ans;
    if (r === 0) ans = modpow(3n, BigInt(q));
    else if (r === 1) ans = modpow(3n, BigInt(q - 1)) * 4n % MOD; // 3^(q-1) * 4
    else ans = modpow(3n, BigInt(q)) * 2n % MOD; // 3^q * 2
    return Number(ans);
};
