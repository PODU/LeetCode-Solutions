/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} price
 * @param {number[][]} trips
 * @return {number}
 */
var minimumTotalPrice = function(n, edges, price, trips) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }

    const count = new Array(n).fill(0);
    // find path start->end via iterative DFS with parent, then bump counts
    const pathBump = (start, end) => {
        const parent = new Array(n).fill(-2);
        parent[start] = -1;
        const stack = [start];
        while (stack.length) {
            const u = stack.pop();
            if (u === end) break;
            for (const v of adj[u]) if (parent[v] === -2) { parent[v] = u; stack.push(v); }
        }
        let cur = end;
        while (cur !== -1) { count[cur]++; cur = parent[cur]; }
    };
    for (const [s, e] of trips) pathBump(s, e);

    // tree DP (iterative post-order) rooted at 0
    const parent = new Array(n).fill(-1);
    const order = [];
    const visited = new Uint8Array(n);
    const st = [0];
    visited[0] = 1;
    while (st.length) {
        const u = st.pop();
        order.push(u);
        for (const v of adj[u]) if (!visited[v]) { visited[v] = 1; parent[v] = u; st.push(v); }
    }
    const dpFull = new Array(n).fill(0); // not halved
    const dpHalf = new Array(n).fill(0); // halved
    for (let i = order.length - 1; i >= 0; i--) {
        const u = order[i];
        const base = price[u] * count[u];
        let full = base, half = base / 2;
        for (const v of adj[u]) {
            if (v === parent[u]) continue;
            full += Math.min(dpFull[v], dpHalf[v]); // child free to choose
            half += dpFull[v]; // u halved -> child not halved
        }
        dpFull[u] = full;
        dpHalf[u] = half;
    }
    return Math.min(dpFull[0], dpHalf[0]);
};
