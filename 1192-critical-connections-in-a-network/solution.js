/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number[][]}
 */
// tarjan bridge-finding — iterative DFS computing discovery times
var criticalConnections = function(n, connections) {
    const adj = Array.from({ length: n }, () => []);
    connections.forEach(([a, b], idx) => {
        adj[a].push([b, idx]);
        adj[b].push([a, idx]);
    });

    const disc = new Int32Array(n).fill(-1);
    const low = new Int32Array(n);
    const bridges = [];
    let timer = 0;

    for (let start = 0; start < n; start++) {
        if (disc[start] !== -1) continue;
        // stack frames: [node, parentEdgeIdx, neighborPointer]
        const stack = [[start, -1, 0]];
        disc[start] = low[start] = timer++;

        while (stack.length > 0) {
            const frame = stack[stack.length - 1];
            const [u, parentEdge] = frame;
            if (frame[2] < adj[u].length) {
                const [v, edgeIdx] = adj[u][frame[2]++];
                if (edgeIdx === parentEdge) continue;
                if (disc[v] !== -1) {
                    low[u] = Math.min(low[u], disc[v]);
                } else {
                    disc[v] = low[v] = timer++;
                    stack.push([v, edgeIdx, 0]);
                }
            } else {
                stack.pop();
                if (stack.length > 0) {
                    const pu = stack[stack.length - 1][0];
                    low[pu] = Math.min(low[pu], low[u]);
                    if (low[u] > disc[pu]) {
                        bridges.push([pu, u]);
                    }
                }
            }
        }
    }
    return bridges;
};
