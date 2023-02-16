/**
 * @param {number[][]} graph
 * @return {number}
 */
var shortestPathLength = function(graph) {
    const n = graph.length;
    if (n === 1) return 0;
    const full = (1 << n) - 1;

    const seen = Array.from({ length: n }, () => new Uint8Array(1 << n));
    let queue = [];
    for (let i = 0; i < n; i++) {
        queue.push([i, 1 << i]);
        seen[i][1 << i] = 1;
    }

    let dist = 0;
    while (queue.length > 0) {
        const next = [];
        for (const [node, mask] of queue) {
            if (mask === full) return dist;
            for (const nb of graph[node]) {
                const nmask = mask | (1 << nb);
                if (!seen[nb][nmask]) {
                    seen[nb][nmask] = 1;
                    next.push([nb, nmask]);
                }
            }
        }
        queue = next;
        dist++;
    }
    return -1; // unreachable for connected input
};
