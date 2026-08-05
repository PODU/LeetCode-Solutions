/**
 * @param {number} n
 * @param {number[][]} queries
 * @return {number[]}
 */
var productQueries = function(n, queries) {
    const MOD = 1000000007n;
    const exps = [];
    for (let b = 0; b < 31; b++) if (n & (1 << b)) exps.push(b);
    const pre = [0];
    for (let i = 0; i < exps.length; i++) pre.push(pre[i] + exps[i]);
    const modpow = (e) => { let r = 1n, base = 2n; while (e > 0n) { if (e & 1n) r = (r * base) % MOD; base = (base * base) % MOD; e >>= 1n; } return r; };
    return queries.map(([l, r]) => Number(modpow(BigInt(pre[r + 1] - pre[l]))));
};
