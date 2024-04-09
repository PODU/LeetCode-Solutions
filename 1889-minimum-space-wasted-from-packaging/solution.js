/**
 * @param {number[]} packages
 * @param {number[][]} boxes
 * @return {number}
 */
// sort packages once with prefix sums. For each supplier, sort its
var minWastedSpace = function(packages, boxes) {
    const MOD = 1000000007;
    packages.sort((a, b) => a - b);
    const n = packages.length;
    const prefix = new Array(n + 1);
    prefix[0] = 0;
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + packages[i];
    const maxPkg = packages[n - 1];

    // number of packages <= v
    const countLE = (v) => {
        let lo = 0, hi = n;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (packages[mid] <= v) lo = mid + 1; else hi = mid; }
        return lo;
    };

    let best = Infinity;
    for (const supplier of boxes) {
        supplier.sort((a, b) => a - b);
        if (supplier[supplier.length - 1] < maxPkg) continue; // can't fit all
        let waste = 0, ptr = 0;
        for (const b of supplier) {
            if (ptr >= n) break;
            const idx = countLE(b); // packages [ptr, idx-1] fit in size b
            if (idx > ptr) {
                waste += b * (idx - ptr) - (prefix[idx] - prefix[ptr]);
                ptr = idx;
            }
        }
        if (waste < best) best = waste;
    }
    return best === Infinity ? -1 : best % MOD;
};
