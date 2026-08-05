/**
 * @param {string} s
 * @return {number}
 */
// each operation replaces s with the previous permutation in
var makeStringSorted = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    const fact = new Array(n + 1);
    const invfact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * BigInt(i) % MOD;
    const modpow = (b, e) => { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; } return r; };
    invfact[n] = modpow(fact[n], MOD - 2n);
    for (let i = n; i > 0; i--) invfact[i - 1] = invfact[i] * BigInt(i) % MOD;

    const freq = new Array(26).fill(0);
    for (const ch of s) freq[ch.charCodeAt(0) - 97]++;

    let rank = 0n;
    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 97;
        let invDenom = 1n;
        for (let d = 0; d < 26; d++) invDenom = invDenom * invfact[freq[d]] % MOD;
        const perms = fact[n - i - 1] * invDenom % MOD;
        let smaller = 0;
        for (let d = 0; d < c; d++) smaller += freq[d];
        rank = (rank + perms * BigInt(smaller)) % MOD;
        freq[c]--;
    }
    return Number(rank);
};
