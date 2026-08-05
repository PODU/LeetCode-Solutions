/**
 * @param {number[]} deliciousness
 * @return {number}
 */
// A good pair sums to a power of two. Sweep the array keeping a
var countPairs = function(deliciousness) {
    const MOD = 1000000007;
    const seen = new Map();
    let count = 0;
    for (const d of deliciousness) {
        for (let p = 0; p <= 21; p++) {
            const need = (1 << p) - d;
            if (seen.has(need)) count = (count + seen.get(need)) % MOD;
        }
        seen.set(d, (seen.get(d) || 0) + 1);
    }
    return count;
};
