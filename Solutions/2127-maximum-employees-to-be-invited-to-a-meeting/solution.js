/**
 * @param {number[]} favorite
 * @return {number}
 */
// each employee points to exactly one favorite — a functional graph whose
var maximumInvitations = function(favorite) {
    const n = favorite.length;
    const indeg = new Array(n).fill(0);
    for (let i = 0; i < n; i++) indeg[favorite[i]]++;
    const depth = new Array(n).fill(1);
    const removed = new Array(n).fill(false);
    const q = [];
    for (let i = 0; i < n; i++) if (indeg[i] === 0) q.push(i);
    for (let h = 0; h < q.length; h++) {
        const u = q[h];
        removed[u] = true;
        const v = favorite[u];
        if (depth[u] + 1 > depth[v]) depth[v] = depth[u] + 1;
        if (--indeg[v] === 0) q.push(v);
    }

    let maxCycle = 0, sumTwo = 0;
    const vis = new Array(n).fill(false);
    for (let i = 0; i < n; i++) {
        if (removed[i] || vis[i]) continue;
        let len = 0, cur = i;
        while (!vis[cur]) { vis[cur] = true; cur = favorite[cur]; len++; }
        if (len > maxCycle) maxCycle = len;
    }
    for (let i = 0; i < n; i++) {
        if (favorite[favorite[i]] === i && i < favorite[i]) sumTwo += depth[i] + depth[favorite[i]];
    }
    return Math.max(maxCycle, sumTwo);
};
