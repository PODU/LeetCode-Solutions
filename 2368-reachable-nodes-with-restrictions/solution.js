/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} restricted
 * @return {number}
 */
// build the tree adjacency, mark restricted nodes as blocked, and BFS/DFS from
var reachableNodes = function(n, edges, restricted) {
    const blocked = new Uint8Array(n);
    for (const r of restricted) blocked[r] = 1;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }
    const seen = new Uint8Array(n);
    let count = 0;
    const stack = [0];
    seen[0] = 1;
    while (stack.length) {
        const node = stack.pop();
        count++;
        for (const nb of adj[node]) {
            if (!seen[nb] && !blocked[nb]) { seen[nb] = 1; stack.push(nb); }
        }
    }
    return count;
};
