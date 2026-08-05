/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
var countPaths = function(n, roads) {
    const MOD = 1000000007;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v, t] of roads) { adj[u].push([v, t]); adj[v].push([u, t]); }
    const dist = new Array(n).fill(Infinity);
    const ways = new Array(n).fill(0);
    const done = new Array(n).fill(false);
    dist[0] = 0; ways[0] = 1;
    for (let it = 0; it < n; it++) {
        let u = -1, best = Infinity;
        for (let i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u === -1) break;
        done[u] = true;
        for (const [v, t] of adj[u]) {
            const nd = dist[u] + t;
            if (nd < dist[v]) { dist[v] = nd; ways[v] = ways[u]; }
            else if (nd === dist[v]) { ways[v] = (ways[v] + ways[u]) % MOD; }
        }
    }
    return ways[n - 1];
};
