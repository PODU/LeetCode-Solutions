/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {boolean}
 */
var isPossible = function(n, edges) {
    const adj = Array.from({ length: n + 1 }, () => new Set());
    for (const [a, b] of edges) { adj[a].add(b); adj[b].add(a); }
    const odd = [];
    for (let v = 1; v <= n; v++) if (adj[v].size % 2 === 1) odd.push(v);

    const notEdge = (x, y) => !adj[x].has(y);
    if (odd.length === 0) return true;
    if (odd.length === 2) {
        const [a, b] = odd;
        if (notEdge(a, b)) return true;
        for (let c = 1; c <= n; c++) {
            if (c !== a && c !== b && notEdge(a, c) && notEdge(b, c)) return true;
        }
        return false;
    }
    if (odd.length === 4) {
        const [a, b, c, d] = odd;
        return (notEdge(a, b) && notEdge(c, d)) ||
               (notEdge(a, c) && notEdge(b, d)) ||
               (notEdge(a, d) && notEdge(b, c));
    }
    return false;
};
