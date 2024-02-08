/**
 * @param {number[][]} queries
 * @return {number[]}
 */
var waysToFillArray = function(queries) {
    const MOD = 1000000007n;
    const MAXK = 10001;
    const spf = new Int32Array(MAXK);
    for (let i = 2; i < MAXK; i++) {
        if (spf[i] === 0) {
            for (let j = i; j < MAXK; j += i) if (spf[j] === 0) spf[j] = i;
        }
    }
    const modpow = (b, e) => {
        let r = 1n; b %= MOD;
        while (e > 0n) { if (e & 1n) r = r * b % MOD; b = b * b % MOD; e >>= 1n; }
        return r;
    };
    const inv = new Array(21);
    for (let i = 1; i <= 20; i++) inv[i] = modpow(BigInt(i), MOD - 2n);

    // C(n+e-1, e) = product_{i=1..e} (n-1+i) * inv[i]
    const comb = (n, e) => {
        let res = 1n;
        for (let i = 1; i <= e; i++) {
            res = res * (BigInt(n - 1 + i) % MOD) % MOD;
            res = res * inv[i] % MOD;
        }
        return res;
    };

    return queries.map(([n, k]) => {
        let ways = 1n;
        while (k > 1) {
            const p = spf[k];
            let e = 0;
            while (k % p === 0) { k = (k / p) | 0; e++; }
            ways = ways * comb(n, e) % MOD;
        }
        return Number(ways);
    });
};
