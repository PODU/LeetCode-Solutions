/**
 * @param {string} s
 * @param {number} k
 * @param {number} minLength
 * @return {number}
 */
var beautifulPartitions = function(s, k, minLength) {
    const MOD = 1000000007;
    const n = s.length;
    const prime = (c) => c === '2' || c === '3' || c === '5' || c === '7';
    if (!prime(s[0]) || prime(s[n - 1])) return 0;

    let prev = new Array(n + 1).fill(0);
    prev[0] = 1;
    for (let j = 1; j <= k; j++) {
        const cur = new Array(n + 1).fill(0);
        let pref = 0, t = -1; // pref = sum of prev[a] over prime-start a in [0, t]
        for (let b = 1; b <= n; b++) {
            const limit = b - minLength;
            while (t < limit) {
                t++;
                if (t < n && prime(s[t])) pref = (pref + prev[t]) % MOD;
            }
            if (limit >= 0 && !prime(s[b - 1])) cur[b] = pref;
        }
        prev = cur;
    }
    return prev[n] % MOD;
};
