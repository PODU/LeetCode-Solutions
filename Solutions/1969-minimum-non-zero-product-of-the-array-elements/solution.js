/**
 * @param {number} p
 * @return {number}
 */
var minNonZeroProduct = function(p) {
    const MOD = 1000000007n;
    const P = BigInt(p);
    const max = (1n << P) - 1n; // 2^p - 1
    let base = (max - 1n) % MOD; // 2^p - 2 (mod)
    let exp = (1n << (P - 1n)) - 1n; // 2^(p-1) - 1
    let r = 1n;
    while (exp > 0n) {
        if (exp & 1n) r = (r * base) % MOD;
        base = (base * base) % MOD;
        exp >>= 1n;
    }
    return Number(((max % MOD) * r) % MOD);
};
