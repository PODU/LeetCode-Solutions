/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var magnificentSets = function(n, edges) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }

    // bipartite check + component id
    const comp = new Array(n + 1).fill(-1);
    const color = new Array(n + 1).fill(0);
    let cid = 0;
    for (let s = 1; s <= n; s++) {
        if (comp[s] !== -1) continue;
        // BFS 2-color
        const q = [s];
        comp[s] = cid; color[s] = 1;
        while (q.length) {
            const u = q.pop();
            for (const v of adj[u]) {
                if (color[v] === 0) { color[v] = -color[u]; comp[v] = cid; q.push(v); }
                else if (color[v] === color[u]) return -1; // odd cycle
            }
        }
        cid++;
    }

    // for each start node, BFS eccentricity; track per-component max layers
    const best = new Array(cid).fill(0);
    const dist = new Array(n + 1);
    for (let s = 1; s <= n; s++) {
        dist.fill(-1);
        dist[s] = 0;
        let queue = [s], maxLevel = 0;
        while (queue.length) {
            const next = [];
            for (const u of queue) {
                for (const v of adj[u]) if (dist[v] === -1) {
                    dist[v] = dist[u] + 1;
                    if (dist[v] > maxLevel) maxLevel = dist[v];
                    next.push(v);
                }
            }
            queue = next;
        }
        const c = comp[s];
        if (maxLevel + 1 > best[c]) best[c] = maxLevel + 1;
    }

    let total = 0;
    for (const b of best) total += b;
    return total;
};
