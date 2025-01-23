/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
var findShortestCycle = function(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }

    let best = Infinity;
    const dist = new Int32Array(n);
    const parent = new Int32Array(n);
    for (let src = 0; src < n; src++) {
        dist.fill(-1);
        dist[src] = 0;
        parent[src] = -1;
        let queue = [src];
        while (queue.length) {
            const next = [];
            for (const u of queue) {
                for (const v of adj[u]) {
                    if (dist[v] === -1) {
                        dist[v] = dist[u] + 1;
                        parent[v] = u;
                        next.push(v);
                    } else if (v !== parent[u]) {
                        best = Math.min(best, dist[u] + dist[v] + 1);
                    }
                }
            }
            queue = next;
        }
    }
    return best === Infinity ? -1 : best;
};
