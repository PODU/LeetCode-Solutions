/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number}
 */
// binary search the answer length L. For a given L, use a rolling hash
var longestCommonSubpath = function(n, paths) {
    const m = paths.length;
    let minLen = Infinity;
    for (const p of paths) minLen = Math.min(minLen, p.length);
    if (minLen === 0) return 0;

    const MOD1 = 1000000007, B1 = 131;
    const MOD2 = 998244353, B2 = 137;

    // hashes of all length-L windows of path p -> Set of "h1,h2" keys
    // if `filter` given, only keep keys present in it (intersection)
    const windowKeys = (path, L, powB1, powB2, filter) => {
        const len = path.length;
        if (len < L) return new Set();
        let h1 = 0, h2 = 0;
        for (let i = 0; i < L; i++) {
            h1 = (h1 * B1 + path[i] + 1) % MOD1;
            h2 = (h2 * B2 + path[i] + 1) % MOD2;
        }
        const out = new Set();
        const push = () => {
            const key = h1 + ',' + h2;   // string key avoids unsafe-integer collisions
            if (!filter || filter.has(key)) out.add(key);
        };
        push();
        for (let i = L; i < len; i++) {
            h1 = ((h1 - (path[i - L] + 1) * powB1 % MOD1) % MOD1 + MOD1) % MOD1;
            h1 = (h1 * B1 + path[i] + 1) % MOD1;
            h2 = ((h2 - (path[i - L] + 1) * powB2 % MOD2) % MOD2 + MOD2) % MOD2;
            h2 = (h2 * B2 + path[i] + 1) % MOD2;
            push();
        }
        return out;
    };

    const feasible = (L) => {
        if (L === 0) return true;
        let powB1 = 1, powB2 = 1;
        for (let i = 0; i < L - 1; i++) {
            powB1 = powB1 * B1 % MOD1;
            powB2 = powB2 * B2 % MOD2;
        }
        let common = windowKeys(paths[0], L, powB1, powB2, null);
        for (let i = 1; i < m && common.size > 0; i++) {
            common = windowKeys(paths[i], L, powB1, powB2, common);
        }
        return common.size > 0;
    };

    let lo = 0, hi = minLen;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (feasible(mid)) lo = mid;
        else hi = mid - 1;
    }
    return lo;
};
