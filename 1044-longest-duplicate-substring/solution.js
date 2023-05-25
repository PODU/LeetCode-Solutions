/**
 * @param {string} s
 * @return {string}
 */
// binary search the length; test each length with a Rabin-Karp
var longestDupSubstring = function(s) {
    const n = s.length;
    const MOD = (1n << 61n) - 1n;
    const BASE = 131n;
    const codes = new Array(n);
    for (let i = 0; i < n; i++) codes[i] = BigInt(s.charCodeAt(i) - 96);

    // returns start index of a duplicated substring of length len, or -1
    const check = (len) => {
        if (len === 0) return 0;
        let pow = 1n;
        for (let i = 1; i < len; i++) pow = (pow * BASE) % MOD;

        let hash = 0n;
        for (let i = 0; i < len; i++) hash = (hash * BASE + codes[i]) % MOD;

        const seen = new Map(); // hash -> array of start indices
        seen.set(hash, [0]);

        for (let i = 1; i + len <= n; i++) {
            hash = ((hash - codes[i - 1] * pow % MOD + MOD * MOD) % MOD * BASE + codes[i + len - 1]) % MOD;
            const key = hash;
            const starts = seen.get(key);
            if (starts !== undefined) {
                const cand = s.slice(i, i + len);
                for (const st of starts) {
                    if (s.slice(st, st + len) === cand) return i;
                }
                starts.push(i);
            } else {
                seen.set(key, [i]);
            }
        }
        return -1;
    };

    let lo = 0, hi = n - 1;
    let bestStart = -1, bestLen = 0;
    while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        const idx = check(mid);
        if (idx !== -1) {
            bestStart = idx;
            bestLen = mid;
            lo = mid + 1;
        } else {
            hi = mid - 1;
        }
    }
    return bestLen === 0 ? '' : s.slice(bestStart, bestStart + bestLen);
};
