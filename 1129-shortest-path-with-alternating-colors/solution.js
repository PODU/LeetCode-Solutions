/**
 * @param {number} n
 * @param {number[][]} redEdges
 * @param {number[][]} blueEdges
 * @return {number[]}
 */
// BFS over states (node, colorOfLastEdge). Start with both colors
var shortestAlternatingPaths = function(n, redEdges, blueEdges) {
    const adj = [[], []]; // 0 = red, 1 = blue
    adj[0] = Array.from({ length: n }, () => []);
    adj[1] = Array.from({ length: n }, () => []);
    for (const [a, b] of redEdges) adj[0][a].push(b);
    for (const [a, b] of blueEdges) adj[1][a].push(b);

    const dist = [new Array(n).fill(-1), new Array(n).fill(-1)];
    dist[0][0] = 0;
    dist[1][0] = 0;
    let frontier = [[0, 0], [0, 1]]; // [node, lastColor]
    let steps = 0;

    while (frontier.length > 0) {
        steps++;
        const next = [];
        for (const [node, lastColor] of frontier) {
            const color = lastColor ^ 1;
            for (const nb of adj[color][node]) {
                if (dist[color][nb] === -1) {
                    dist[color][nb] = steps;
                    next.push([nb, color]);
                }
            }
        }
        frontier = next;
    }

    const out = new Array(n);
    for (let i = 0; i < n; i++) {
        const a = dist[0][i], b = dist[1][i];
        out[i] = a === -1 ? b : (b === -1 ? a : Math.min(a, b));
    }
    return out;
};
