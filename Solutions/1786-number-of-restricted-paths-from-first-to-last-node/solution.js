/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
// run Dijkstra from node n to get dist[x] = shortest distance to n
var countRestrictedPaths = function(n, edges) {
    const MOD = 1000000007;
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [u, v, w] of edges) {
        adj[u].push([v, w]);
        adj[v].push([u, w]);
    }
    const dist = new Array(n + 1).fill(Infinity);
    dist[n] = 0;
    // min-heap of [dist, node]
    const heap = [[0, n]];
    const swap = (a, b) => { const t = heap[a]; heap[a] = heap[b]; heap[b] = t; };
    const push = (item) => {
        heap.push(item);
        let i = heap.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; swap(p, i); i = p; }
    };
    const pop = () => {
        const top = heap[0], last = heap.pop();
        if (heap.length) { heap[0] = last; let i = 0; const m = heap.length;
            while (true) { let s = i, l = 2 * i + 1, r = l + 1;
                if (l < m && heap[l][0] < heap[s][0]) s = l;
                if (r < m && heap[r][0] < heap[s][0]) s = r;
                if (s === i) break; swap(s, i); i = s; } }
        return top;
    };

    const order = [];
    const done = new Uint8Array(n + 1);
    while (heap.length) {
        const [d, u] = pop();
        if (done[u]) continue;
        done[u] = 1;
        order.push(u);
        for (const [v, w] of adj[u]) {
            if (d + w < dist[v]) { dist[v] = d + w; push([dist[v], v]); }
        }
    }

    const f = new Array(n + 1).fill(0);
    f[n] = 1;
    for (const u of order) { // increasing dist order
        if (u === n) continue;
        let sum = 0;
        for (const [v] of adj[u]) {
            if (dist[v] < dist[u]) sum = (sum + f[v]) % MOD;
        }
        f[u] = sum;
    }
    return f[1];
};
