/**
 * @param {number} n
 * @param {number} maxValue
 * @return {number}
 */
var idealArrays = function(n, maxValue) {
    const MOD = 1000000007n;
    let MAXC = 1;
    while ((1 << MAXC) <= maxValue) MAXC++; // max strict-chain length
    // dp[v][c] strict chains of length c ending at v
    const dp = Array.from({ length: maxValue + 1 }, () => new Array(MAXC + 1).fill(0n));
    for (let v = 1; v <= maxValue; v++) dp[v][1] = 1n;
    for (let v = 1; v <= maxValue; v++) {
        for (let c = 1; c < MAXC; c++) {
            if (dp[v][c] === 0n) continue;
            for (let w = 2 * v; w <= maxValue; w += v) {
                dp[w][c + 1] = (dp[w][c + 1] + dp[v][c]) % MOD;
            }
        }
    }
    const N = n; // need up to n-1
    const fact = new Array(N).fill(1n);
    for (let i = 1; i < N; i++) fact[i] = (fact[i - 1] * BigInt(i)) % MOD;
    const modpow = (b, e) => { let r = 1n; b %= MOD; while (e > 0n) { if (e & 1n) r = (r * b) % MOD; b = (b * b) % MOD; e >>= 1n; } return r; };
    const inv = (x) => modpow(x, MOD - 2n);
    const comb = (a, b) => { // C(a, b)
        if (b < 0 || b > a) return 0n;
        return (fact[a] * inv(fact[b]) % MOD) * inv(fact[a - b]) % MOD;
    };
    let ans = 0n;
    for (let v = 1; v <= maxValue; v++) {
        for (let c = 1; c <= MAXC; c++) {
            if (dp[v][c] === 0n) continue;
            ans = (ans + dp[v][c] * comb(n - 1, c - 1)) % MOD;
        }
    }
    return Number(ans);
};
