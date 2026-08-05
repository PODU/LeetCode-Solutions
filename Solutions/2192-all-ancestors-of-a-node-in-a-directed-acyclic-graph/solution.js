/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
// for each node u in increasing order, DFS along outgoing edges and add
var getAncestors = function(n, edges) {
    const adj = Array.from({ length: n }, () => []);
    for (const [f, t] of edges) adj[f].push(t);
    const ans = Array.from({ length: n }, () => []);
    for (let u = 0; u < n; u++) {
        const seen = new Uint8Array(n);
        const stack = [u];
        seen[u] = 1;
        while (stack.length) {
            const cur = stack.pop();
            for (const v of adj[cur]) {
                if (!seen[v]) { seen[v] = 1; ans[v].push(u); stack.push(v); }
            }
        }
    }
    return ans;
};
