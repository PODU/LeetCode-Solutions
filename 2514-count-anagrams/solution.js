/**
 * @param {string} s
 * @return {number}
 */
var countAnagrams = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    const fact = new Array(n + 1);
    fact[0] = 1n;
    for (let i = 1; i <= n; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    const power = (b, e) => { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; } return r; };
    const invFact = new Array(n + 1);
    invFact[n] = power(fact[n], MOD - 2n);
    for (let i = n; i > 0; i--) invFact[i - 1] = (invFact[i] * BigInt(i)) % MOD;

    let ans = 1n;
    for (const word of s.split(' ')) {
        let ways = fact[word.length];
        const cnt = new Array(26).fill(0);
        for (let i = 0; i < word.length; i++) cnt[word.charCodeAt(i) - 97]++;
        for (const c of cnt) if (c > 1) ways = (ways * invFact[c]) % MOD;
        ans = (ans * ways) % MOD;
    }
    return Number(ans);
};
