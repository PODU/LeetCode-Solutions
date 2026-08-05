/**
 * @param {number[]} nums
 * @return {number}
 */
// meet in the middle. The two groups each get exactly n elements, so if
var minimumDifference = function(nums) {
    const N = nums.length, n = N / 2;
    let total = 0;
    for (const v of nums) total += v;
    const left = nums.slice(0, n), right = nums.slice(n);
    const gen = (arr) => {
        const g = Array.from({ length: n + 1 }, () => []);
        const m = arr.length;
        for (let mask = 0; mask < (1 << m); mask++) {
            let s = 0, c = 0;
            for (let i = 0; i < m; i++) if (mask & (1 << i)) { s += arr[i]; c++; }
            g[c].push(s);
        }
        return g;
    };
    const L = gen(left), R = gen(right);
    for (const arr of R) arr.sort((a, b) => a - b);
    let ans = Infinity;
    for (let a = 0; a <= n; a++) {
        const arr = R[n - a];
        for (const s of L[a]) {
            const target = total / 2 - s;
            let lo = 0, hi = arr.length;
            while (lo < hi) { const mid = (lo + hi) >> 1; if (arr[mid] < target) lo = mid + 1; else hi = mid; }
            for (const idx of [lo - 1, lo]) {
                if (idx >= 0 && idx < arr.length) {
                    const diff = Math.abs(2 * (s + arr[idx]) - total);
                    if (diff < ans) ans = diff;
                }
            }
        }
    }
    return ans;
};
