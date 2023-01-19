/**
 * @param {number} n
 * @return {number}
 */
var numTilings = function(n) {
    const MOD = 1000000007;
    if (n === 0) return 1;
    if (n === 1) return 1;
    if (n === 2) return 2;

    let a = 1; // f(0)
    let b = 1; // f(1)
    let c = 2; // f(2)

    for (let i = 3; i <= n; i++) {
        const cur = (2 * c + a) % MOD;
        a = b;
        b = c;
        c = cur;
    }

    return c;
};
