/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
// because a path may reuse roads and revisit cities freely, any road in the connected
var minScore = function(n, roads) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [a, b, d] of roads) { adj[a].push([b, d]); adj[b].push([a, d]); }
    const visited = new Array(n + 1).fill(false);
    visited[1] = true;
    let best = Infinity;
    const queue = [1];
    while (queue.length) {
        const u = queue.pop();
        for (const [v, d] of adj[u]) {
            if (d < best) best = d;
            if (!visited[v]) { visited[v] = true; queue.push(v); }
        }
    }
    return best;
};
