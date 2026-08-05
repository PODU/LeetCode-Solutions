/**
 * @param {number[]} rains
 * @return {number[]}
 */
// collect dry-day indices in order. When rain falls on an already
var avoidFlood = function(rains) {
    const n = rains.length;
    const ans = new Array(n);
    const fullSince = new Map(); // lake -> day it was filled
    const dryDays = []; // indices of dry days (ascending)
    const parent = []; // parent[p] = next possibly-unused position >= p
    const find = p => {
        let r = p;
        while (r < parent.length && parent[r] !== r) r = parent[r];
        while (p < parent.length && parent[p] !== p) {
            const nxt = parent[p];
            parent[p] = r;
            p = nxt;
        }
        return r;
    };
    for (let i = 0; i < n; i++) {
        const lake = rains[i];
        if (lake === 0) {
            ans[i] = 1; // may dry any lake; overwritten if actually needed
            parent.push(dryDays.length);
            dryDays.push(i);
            continue;
        }
        ans[i] = -1;
        if (fullSince.has(lake)) {
            const f = fullSince.get(lake);
            // first dry-day position with day > f
            let lo = 0, hi = dryDays.length;
            while (lo < hi) {
                const mid = (lo + hi) >>> 1;
                if (dryDays[mid] > f) hi = mid; else lo = mid + 1;
            }
            const pos = find(lo);
            if (pos >= dryDays.length) return [];
            ans[dryDays[pos]] = lake;
            parent[pos] = pos + 1;
        }
        fullSince.set(lake, i);
    }
    return ans;
};
