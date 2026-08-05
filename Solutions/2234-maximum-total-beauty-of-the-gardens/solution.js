/**
 * @param {number[]} flowers
 * @param {number} newFlowers
 * @param {number} target
 * @param {number} full
 * @param {number} partial
 * @return {number}
 */
var maximumBeauty = function(flowers, newFlowers, target, full, partial) {
    const n = flowers.length;
    const f = flowers.map(x => Math.min(x, target)).sort((a, b) => a - b);
    const pre = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + f[i];

    let m = 0; // count of gardens < target
    while (m < n && f[m] < target) m++;

    // cost to complete the suffix starting at index i (bring each to target)
    const costComplete = new Array(n + 2).fill(0);
    for (let j = n - 1; j >= 0; j--) costComplete[j] = costComplete[j + 1] + Math.max(0, target - f[j]);

    const firstGE = (val) => {
        let lo = 0, hi = n;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (f[mid] >= val) hi = mid; else lo = mid + 1; }
        return lo;
    };

    // max partial-beauty from incomplete prefix [0..i-1] with the given budget
    const prefixBeauty = (i, budget) => {
        if (i === 0) return 0;
        let lo = f[0], hi = target - 1, best = f[0];
        while (lo <= hi) {
            const L = (lo + hi) >> 1;
            const cnt = Math.min(i, firstGE(L)); // gardens in prefix below L
            const cost = L * cnt - pre[cnt];
            if (cost <= budget) { best = L; lo = L + 1; } else hi = L - 1;
        }
        return partial * best;
    };

    let ans = 0;
    for (let c = 0; c <= m; c++) {
        const cost = costComplete[m - c]; // complete the top c of the m incomplete gardens
        if (cost > newFlowers) break;
        const leftover = newFlowers - cost;
        const completeCount = (n - m) + c;
        const beauty = full * completeCount + prefixBeauty(m - c, leftover);
        if (beauty > ans) ans = beauty;
    }
    return ans;
};
