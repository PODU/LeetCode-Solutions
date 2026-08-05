/**
 * @param {number} n
 * @return {number}
 */
// recurrence — adding pair n to a valid (n-1)-arrangement of
var countOrders = function(n) {
    const MOD = 1000000007n;
    let result = 1n;
    for (let i = 1n; i <= BigInt(n); i++) {
        result = result * i % MOD * (2n * i - 1n) % MOD;
    }
    return Number(result);
};
