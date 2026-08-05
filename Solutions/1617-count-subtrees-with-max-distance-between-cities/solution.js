/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
// n <= 15, so enumerate every subset bitmask. A subset is a valid
var countSubgraphsForEachDiameter = function(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [u, v] of edges) { adj[u - 1].push(v - 1); adj[v - 1].push(u - 1); }
    const ans = new Array(n - 1).fill(0);
    const popcount = x => { let c = 0; while (x) { x &= x - 1; c++; } return c; };
    for (let mask = 1; mask < (1 << n); mask++) {
        const size = popcount(mask);
        if (size < 2) continue;
        // BFS from lowest set node, restricted to mask
        let start = 0; while (!(mask & (1 << start))) start++;
        const dist = new Int32Array(n).fill(-1);
        let queue = [start]; dist[start] = 0;
        let visited = 1, diameter = 0;
        while (queue.length) {
            const next = [];
            for (const u of queue) {
                for (const w of adj[u]) {
                    if ((mask & (1 << w)) && dist[w] === -1) {
                        dist[w] = dist[u] + 1;
                        visited++;
                        next.push(w);
                    }
                }
            }
            queue = next;
        }
        if (visited !== size) continue; // not connected
        // diameter: BFS from every node in mask, track max distance
        for (let s = 0; s < n; s++) {
            if (!(mask & (1 << s))) continue;
            const d = new Int32Array(n).fill(-1);
            let q = [s]; d[s] = 0;
            while (q.length) {
                const nx = [];
                for (const u of q) {
                    for (const w of adj[u]) {
                        if ((mask & (1 << w)) && d[w] === -1) {
                            d[w] = d[u] + 1;
                            if (d[w] > diameter) diameter = d[w];
                            nx.push(w);
                        }
                    }
                }
                q = nx;
            }
        }
        if (diameter >= 1) ans[diameter - 1]++;
    }
    return ans;
};
