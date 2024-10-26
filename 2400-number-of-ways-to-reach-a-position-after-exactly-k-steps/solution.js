/**
 * @param {number} startPos
 * @param {number} endPos
 * @param {number} k
 * @return {number}
 */
var numberOfWays = function(startPos, endPos, k) {
    const MOD = 1000000007n;
    const d = Math.abs(endPos - startPos);
    if (d > k || (k - d) % 2 !== 0) return 0;
    const r = (k + d) / 2;
    const fact = new Array(k + 1).fill(1n);
    for (let i = 1; i <= k; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    const modpow = (b, e) => { let res = 1n; b %= MOD; while (e > 0n) { if (e & 1n) res = (res * b) % MOD; b = (b * b) % MOD; e >>= 1n; } return res; };
    const inv = (x) => modpow(x, MOD - 2n);
    const comb = (fact[k] * inv(fact[r]) % MOD) * inv(fact[k - r]) % MOD;
    return Number(comb);
};
