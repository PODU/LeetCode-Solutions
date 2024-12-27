/**
 * @param {number} n
 * @return {number}
 */
// each monkey independently moves clockwise or counter-clockwise, giving 2^n total move
var monkeyMove = function(n) {
    const MOD = 1000000007n;
    let base = 2n, e = BigInt(n), r = 1n;
    while (e > 0n) { if (e & 1n) r = (r * base) % MOD; base = (base * base) % MOD; e >>= 1n; }
    return Number((r - 2n + MOD) % MOD);
};
