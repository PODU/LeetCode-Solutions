/**
 * @param {number[]} stations
 * @param {number} r
 * @param {number} k
 * @return {number}
 */
// binary search the achievable minimum power T. Feasibility is a greedy sweep: precompute
var maxPower = function(stations, r, k) {
    const n = stations.length;
    // prefix sums for base window power
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + stations[i];
    const basePower = new Array(n);
    for (let i = 0; i < n; i++) {
        const lo = Math.max(0, i - r), hi = Math.min(n - 1, i + r);
        basePower[i] = prefix[hi + 1] - prefix[lo];
    }

    const feasible = (T) => {
        const removeAt = new Array(n + 1).fill(0); // diff: added stations stop covering
        let running = 0, budget = k;
        for (let i = 0; i < n; i++) {
            running -= removeAt[i];
            const cur = basePower[i] + running;
            if (cur < T) {
                const need = T - cur;
                if (need > budget) return false;
                budget -= need;
                running += need;
                const end = Math.min(Math.min(i + r, n - 1) + r, n - 1);
                if (end + 1 <= n) removeAt[end + 1] += need;
            }
        }
        return true;
    };

    let maxBase = 0;
    for (const p of basePower) maxBase = Math.max(maxBase, p);
    let lo = 0, hi = maxBase + k;
    while (lo < hi) {
        const mid = Math.floor((lo + hi + 1) / 2);
        if (feasible(mid)) lo = mid; else hi = mid - 1;
    }
    return lo;
};
