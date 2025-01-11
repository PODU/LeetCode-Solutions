/**
 * @param {number[][]} edges
 * @param {number[][]} guesses
 * @param {number} k
 * @return {number}
 */
var rootCount = function(edges, guesses, k) {
    const n = edges.length + 1;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
    const guessSet = new Set();
    for (const [u, v] of guesses) guessSet.add(u * n + v);
    const has = (u, v) => guessSet.has(u * n + v);

    // base count for root 0 + build parent order via iterative DFS
    const parent = new Int32Array(n).fill(-1);
    const order = [];
    const visited = new Uint8Array(n);
    const stack = [0];
    visited[0] = 1;
    let base = 0;
    while (stack.length) {
        const u = stack.pop();
        order.push(u);
        for (const v of adj[u]) if (!visited[v]) {
            visited[v] = 1; parent[v] = u;
            if (has(u, v)) base++;
            stack.push(v);
        }
    }

    const count = new Int32Array(n);
    count[0] = base;
    let ans = base >= k ? 1 : 0;
    for (const u of order) {
        for (const v of adj[u]) {
            if (v === parent[u]) continue; // v is a child of u
            count[v] = count[u] - (has(u, v) ? 1 : 0) + (has(v, u) ? 1 : 0);
            if (count[v] >= k) ans++;
        }
    }
    return ans;
};
