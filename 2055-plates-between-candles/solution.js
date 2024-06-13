/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {number[]}
 */
// precompute a prefix count of plates, and for every index the nearest
var platesBetweenCandles = function(s, queries) {
    const n = s.length;
    const pref = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pref[i + 1] = pref[i] + (s[i] === '*' ? 1 : 0);
    const right = new Array(n).fill(-1); // nearest candle at or after i
    let last = -1;
    for (let i = n - 1; i >= 0; i--) { if (s[i] === '|') last = i; right[i] = last; }
    const left = new Array(n).fill(-1); // nearest candle at or before i
    last = -1;
    for (let i = 0; i < n; i++) { if (s[i] === '|') last = i; left[i] = last; }
    const res = [];
    for (const [l, r] of queries) {
        const L = right[l], R = left[r];
        res.push(L !== -1 && R !== -1 && L < R ? pref[R] - pref[L + 1] : 0);
    }
    return res;
};
