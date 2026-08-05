/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {boolean[]} hasApple
 * @return {number}
 */
var minTime = function(n, edges, hasApple) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) {
        adj[a].push(b);
        adj[b].push(a);
    }

    // iterative post-order to avoid recursion depth limits
    const parent = new Int32Array(n).fill(-1);
    const order = [0];
    const seen = new Uint8Array(n);
    seen[0] = 1;
    for (let qi = 0; qi < order.length; qi++) {
        const u = order[qi];
        for (const v of adj[u]) {
            if (!seen[v]) {
                seen[v] = 1;
                parent[v] = u;
                order.push(v);
            }
        }
    }

    const cost = new Float64Array(n); // subtree collection cost
    const needed = new Uint8Array(n); // subtree contains an apple
    for (let i = order.length - 1; i >= 0; i--) {
        const u = order[i];
        if (hasApple[u]) needed[u] = 1;
        const p = parent[u];
        if (p >= 0 && needed[u]) {
            needed[p] = 1;
            cost[p] += cost[u] + 2;
        }
    }
    return cost[0];
};
