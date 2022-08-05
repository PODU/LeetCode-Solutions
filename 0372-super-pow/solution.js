/**
 * @param {number} a
 * @param {number[]} b
 * @return {number}
 */
var superPow = function(a, b) {
    const MOD = 1337;

    const powmod = (x, k) => {
        x %= MOD;
        let res = 1;
        while (k > 0) {
            if (k & 1) res = (res * x) % MOD;
            x = (x * x) % MOD;
            k >>= 1;
        }
        return res;
    };

    let result = 1;
    for (const d of b) {
        result = (powmod(result, 10) * powmod(a, d)) % MOD;
    }
    return result;
};
