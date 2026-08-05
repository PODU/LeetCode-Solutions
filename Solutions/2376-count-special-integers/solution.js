/**
 * @param {number} n
 * @return {number}
 */
var countSpecialNumbers = function(n) {
    const s = String(n), L = s.length;
    // P(a, b) = a*(a-1)*...*(a-b+1), b factors
    const perm = (a, b) => { let r = 1; for (let t = 0; t < b; t++) r *= (a - t); return r; };
    let ans = 0;
    for (let len = 1; len < L; len++) ans += 9 * perm(9, len - 1);
    const used = new Set();
    for (let i = 0; i < L; i++) {
        const d = +s[i];
        for (let x = (i === 0 ? 1 : 0); x < d; x++) {
            if (!used.has(x)) ans += perm(9 - i, L - 1 - i);
        }
        if (used.has(d)) return ans;
        used.add(d);
    }
    return ans + 1; // n itself is special
};
