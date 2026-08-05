/**
 * @param {number} n
 * @param {number[][]} connections
 * @return {number}
 */
var minReorder = function(n, connections) {
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of connections) {
        adj[a].push([b, 1]); // a->b as stored: away from 0 if a is parent
        adj[b].push([a, 0]);
    }
    const visited = new Uint8Array(n);
    const stack = [0];
    visited[0] = 1;
    let count = 0;
    while (stack.length) {
        const u = stack.pop();
        for (const [v, flag] of adj[u]) {
            if (visited[v]) continue;
            visited[v] = 1;
            count += flag;
            stack.push(v);
        }
    }
    return count;
};
