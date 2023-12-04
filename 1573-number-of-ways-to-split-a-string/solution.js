/**
 * @param {string} s
 * @return {number}
 */
var numWays = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    const ones = [];
    for (let i = 0; i < n; i++) if (s[i] === '1') ones.push(i);
    const total = ones.length;
    if (total % 3 !== 0) return 0;
    if (total === 0) {
        return Number((BigInt(n - 1) * BigInt(n - 2) / 2n) % MOD);
    }
    const k = total / 3;
    const ways1 = BigInt(ones[k] - ones[k - 1]);
    const ways2 = BigInt(ones[2 * k] - ones[2 * k - 1]);
    return Number((ways1 * ways2) % MOD);
};
