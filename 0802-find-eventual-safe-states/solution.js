/**
 * @param {number[][]} graph
 * @return {number[]}
 */
var eventualSafeNodes = function(graph) {
    const n = graph.length;
    const color = new Array(n).fill(0); // 0 unvisited, 1 in-progress, 2 safe

    const isSafe = (node) => {
        if (color[node] > 0) {
            return color[node] === 2;
        }
        color[node] = 1; // mark on stack
        for (const next of graph[node]) {
            if (color[next] === 2) continue;
            if (color[next] === 1 || !isSafe(next)) {
                return false; // reaches a cycle
            }
        }
        color[node] = 2; // all paths safe
        return true;
    };

    const result = [];
    for (let i = 0; i < n; i++) {
        if (isSafe(i)) {
            result.push(i);
        }
    }
    return result;
};
