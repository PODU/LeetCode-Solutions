/**
 * @param {number} n
 * @param {number[][]} edges
 */
var Graph = function(n, edges) {
    this.n = n;
    this.adj = Array.from({ length: n }, () => []);
    for (const [f, t, c] of edges) this.adj[f].push([t, c]);
};

/**
 * @param {number[]} edge
 * @return {void}
 */
Graph.prototype.addEdge = function(edge) {
    this.adj[edge[0]].push([edge[1], edge[2]]);
};

/**
 * @param {number} node1
 * @param {number} node2
 * @return {number}
 */
Graph.prototype.shortestPath = function(node1, node2) {
    const n = this.n;
    const dist = new Array(n).fill(Infinity);
    const done = new Array(n).fill(false);
    dist[node1] = 0;
    for (let iter = 0; iter < n; iter++) {
        let u = -1, best = Infinity;
        for (let i = 0; i < n; i++) if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u === -1) break;
        done[u] = true;
        for (const [v, w] of this.adj[u]) {
            if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
        }
    }
    return dist[node2] === Infinity ? -1 : dist[node2];
};
