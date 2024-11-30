/**
 * @param {string} s
 * @return {number}
 */
// A length-5 palindrome has the shape a b c b a. Fix the center index c; then count how
var countPalindromes = function(s) {
    const MOD = 1000000007n;
    const n = s.length;
    const d = new Array(n);
    for (let i = 0; i < n; i++) d[i] = s.charCodeAt(i) - 48;

    const snap = new Array(n);
    const rSingle = new Array(10).fill(0);
    const rPair = new Array(100).fill(0);
    for (let m = n - 1; m >= 0; m--) {
        snap[m] = rPair.slice();
        const x = d[m];
        for (let y = 0; y < 10; y++) rPair[x * 10 + y] = (rPair[x * 10 + y] + rSingle[y]) % 1000000007;
        rSingle[x]++;
    }

    const lSingle = new Array(10).fill(0);
    const lPair = new Array(100).fill(0);
    let total = 0n;
    for (let m = 0; m < n; m++) {
        const rp = snap[m];
        for (let a = 0; a < 10; a++) {
            for (let b = 0; b < 10; b++) {
                const l = lPair[a * 10 + b];
                if (l === 0) continue;
                const r = rp[b * 10 + a];
                if (r === 0) continue;
                total = (total + BigInt(l) * BigInt(r)) % MOD;
            }
        }
        const y = d[m];
        for (let x = 0; x < 10; x++) lPair[x * 10 + y] = (lPair[x * 10 + y] + lSingle[x]) % 1000000007;
        lSingle[y]++;
    }
    return Number(total);
};
