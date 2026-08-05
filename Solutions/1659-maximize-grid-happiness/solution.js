/**
 * @param {number} m
 * @param {number} n
 * @param {number} introvertsCount
 * @param {number} extrovertsCount
 * @return {number}
 */
// fill cells row-major with a memoized DP. The state is the current
var getMaxGridHappiness = function(m, n, introvertsCount, extrovertsCount) {
    const total = m * n;
    const pow = 3 ** (n - 1);
    const base = [0, 120, 40];
    const delta = [0, -30, 20]; // change to a neighbor's happiness caused by this person
    const interaction = (a, b) => (a && b) ? delta[a] + delta[b] : 0;
    const memo = new Map();
    const dfs = (p, profile, ic, ec) => {
        if (p === total) return 0;
        const key = ((p * 243 + profile) * 7 + ic) * 7 + ec;
        const hit = memo.get(key);
        if (hit !== undefined) return hit;
        const col = p % n;
        const top = Math.floor(profile / pow); // cell p-n
        const left = profile % 3; // cell p-1
        let best = dfs(p + 1, (profile % pow) * 3, ic, ec); // leave empty
        // place introvert
        if (ic > 0) {
            let gain = base[1];
            if (p >= n) gain += interaction(1, top);
            if (col > 0) gain += interaction(1, left);
            best = Math.max(best, gain + dfs(p + 1, (profile % pow) * 3 + 1, ic - 1, ec));
        }
        if (ec > 0) {
            let gain = base[2];
            if (p >= n) gain += interaction(2, top);
            if (col > 0) gain += interaction(2, left);
            best = Math.max(best, gain + dfs(p + 1, (profile % pow) * 3 + 2, ic, ec - 1));
        }
        memo.set(key, best);
        return best;
    };
    return dfs(0, 0, introvertsCount, extrovertsCount);
};
