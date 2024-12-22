/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @return {number}
 */
var maxOutput = function(n, edges, price) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }

    const parent = new Array(n).fill(-1);
    const order = [];
    const visited = new Array(n).fill(false);
    const st = [0];
    visited[0] = true;
    while (st.length) {
        const u = st.pop();
        order.push(u);
        for (const v of adj[u]) if (!visited[v]) { visited[v] = true; parent[v] = u; st.push(v); }
    }

    const g = new Array(n).fill(0); // best downward sum keeping leaf endpoint
    const h = new Array(n).fill(0); // best downward sum dropping leaf endpoint
    let ans = 0;
    for (let idx = order.length - 1; idx >= 0; idx--) {
        const u = order[idx];
        let bestG = -Infinity, bestH = -Infinity; // best among already-seen children (for pairing)
        let maxG = 0, maxH = 0; // for computing g(u), h(u)
        let hasChild = false;
        for (const v of adj[u]) {
            if (v === parent[u]) continue;
            hasChild = true;
            const gc = g[v], hc = h[v];
            if (bestG > -Infinity) {
                ans = Math.max(ans, price[u] + bestG + hc, price[u] + bestH + gc);
            }
            ans = Math.max(ans, gc, price[u] + hc); // single-branch: drop root, or drop leaf
            bestG = Math.max(bestG, gc);
            bestH = Math.max(bestH, hc);
            maxG = Math.max(maxG, gc);
            maxH = Math.max(maxH, hc);
        }
        g[u] = price[u] + maxG;
        h[u] = hasChild ? price[u] + maxH : 0;
    }
    return ans;
};
