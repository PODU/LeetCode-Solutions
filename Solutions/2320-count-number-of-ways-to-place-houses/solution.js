/**
 * @param {number} n
 * @return {number}
 */
var countHousePlacements = function(n) {
    const MOD = 1000000007n;
    let a = 1n, b = 2n; // f(0)=1, f(1)=2
    for (let i = 2; i <= n; i++) { const c = (a + b) % MOD; a = b; b = c; }
    return Number((b * b) % MOD);
};
