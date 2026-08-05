/**
 * @param {number[]} tasks
 * @param {number} sessionTime
 * @return {number}
 */
// n <= 14, so bitmask DP over the set of completed tasks. best[mask] =
var minSessions = function(tasks, sessionTime) {
    const n = tasks.length;
    const FULL = 1 << n;
    const best = new Array(FULL).fill(null);
    best[0] = [1, 0]; // one open session, 0 hours used
    for (let mask = 0; mask < FULL; mask++) {
        const cur = best[mask];
        if (!cur) continue;
        const [s, used] = cur;
        for (let i = 0; i < n; i++) {
            if (mask & (1 << i)) continue;
            let ns, nu;
            if (used + tasks[i] <= sessionTime) { ns = s; nu = used + tasks[i]; }
            else { ns = s + 1; nu = tasks[i]; }
            const nm = mask | (1 << i);
            const prev = best[nm];
            if (!prev || ns < prev[0] || (ns === prev[0] && nu < prev[1])) best[nm] = [ns, nu];
        }
    }
    return best[FULL - 1][0];
};
