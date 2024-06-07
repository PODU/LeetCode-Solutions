/**
 * @param {number[][]} edges
 * @param {number[]} patience
 * @return {number}
 */
var networkBecomesIdle = function(edges, patience) {
    const n = patience.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u].push(v); adj[v].push(u); }
    const dist = new Array(n).fill(-1);
    dist[0] = 0;
    const q = [0];
    for (let h = 0; h < q.length; h++) {
        const u = q[h];
        for (const v of adj[u]) if (dist[v] < 0) { dist[v] = dist[u] + 1; q.push(v); }
    }
    let ans = 0;
    for (let i = 1; i < n; i++) {
        const rt = 2 * dist[i];
        const last = Math.floor((rt - 1) / patience[i]) * patience[i];
        const idle = last + rt + 1;
        if (idle > ans) ans = idle;
    }
    return ans;
};
