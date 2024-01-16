/**
 * @param {number} n
 * @return {number}
 */
var concatenatedBinary = function(n) {
    const MOD = 1000000007n;
    let result = 0n, bits = 0;
    for (let i = 1; i <= n; i++) {
        if ((i & (i - 1)) === 0) bits++; // i is a power of two -> one more bit
        result = ((result << BigInt(bits)) + BigInt(i)) % MOD;
    }
    return Number(result);
};
