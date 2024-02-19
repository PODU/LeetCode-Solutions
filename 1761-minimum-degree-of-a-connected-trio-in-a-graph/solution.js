/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
// build an adjacency matrix and per-node degrees. A trio is three
var minTrioDegree = function(n, edges) {
    const adj = Array.from({ length: n + 1 }, () => new Uint8Array(n + 1));
    const deg = new Int32Array(n + 1);
    for (const [u, v] of edges) {
        adj[u][v] = 1;
        adj[v][u] = 1;
        deg[u]++;
        deg[v]++;
    }
    let best = Infinity;
    for (const [u, v] of edges) {
        for (let w = 1; w <= n; w++) {
            if (adj[u][w] && adj[v][w]) {
                const d = deg[u] + deg[v] + deg[w] - 6;
                if (d < best) best = d;
            }
        }
    }
    return best === Infinity ? -1 : best;
};
