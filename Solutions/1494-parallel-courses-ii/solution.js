/**
 * @param {number} n
 * @param {number[][]} relations
 * @param {number} k
 * @return {number}
 */
var minNumberOfSemesters = function(n, relations, k) {
    const prereq = new Array(n).fill(0);
    for (const [a, b] of relations) prereq[b - 1] |= 1 << (a - 1);
    const full = (1 << n) - 1;
    const popcount = x => {
        let c = 0;
        while (x) { x &= x - 1; c++; }
        return c;
    };
    const dp = new Int32Array(1 << n).fill(0x3f3f3f3f);
    dp[0] = 0;
    for (let mask = 0; mask <= full; mask++) {
        if (dp[mask] === 0x3f3f3f3f) continue;
        let avail = 0;
        for (let c = 0; c < n; c++) {
            if (!(mask & (1 << c)) && (prereq[c] & mask) === prereq[c]) avail |= 1 << c;
        }
        if (avail === 0) continue;
        const next = dp[mask] + 1;
        if (popcount(avail) <= k) {
            const nm = mask | avail;
            if (next < dp[nm]) dp[nm] = next;
        } else {
            for (let sub = avail; sub > 0; sub = (sub - 1) & avail) {
                if (popcount(sub) <= k) {
                    const nm = mask | sub;
                    if (next < dp[nm]) dp[nm] = next;
                }
            }
        }
    }
    return dp[full];
};
