/**
 * @param {number[]} jobs
 * @param {number} k
 * @return {number}
 */
var minimumTimeRequired = function(jobs, k) {
    jobs.sort((a, b) => b - a);
    const n = jobs.length;
    const loads = new Array(k).fill(0);

    const canFit = (limit) => {
        const dfs = (i) => {
            if (i === n) return true;
            const seen = new Set();
            for (let w = 0; w < k; w++) {
                if (seen.has(loads[w])) continue; // symmetry: skip equal loads
                if (loads[w] + jobs[i] > limit) continue;
                seen.add(loads[w]);
                loads[w] += jobs[i];
                if (dfs(i + 1)) return true;
                loads[w] -= jobs[i];
                if (loads[w] === 0) break; // no point trying another empty worker
            }
            return false;
        };
        loads.fill(0);
        return dfs(0);
    };

    let lo = Math.max(...jobs);
    let hi = jobs.reduce((a, b) => a + b, 0);
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (canFit(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
