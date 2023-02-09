/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
// build an adjacency list for the tree
var sumOfDistancesInTree = function(n, edges) {
    var adj = new Array(n);
    for (var i = 0; i < n; i++) adj[i] = [];
    for (var e = 0; e < edges.length; e++) {
        adj[edges[e][0]].push(edges[e][1]);
        adj[edges[e][1]].push(edges[e][0]);
    }

    var count = new Array(n).fill(1);
    var res = new Array(n).fill(0);

    var order = [];
    var parent = new Array(n).fill(-1);
    var stack = [0];
    var visited = new Array(n).fill(false);
    visited[0] = true;
    while (stack.length) {
        var u = stack.pop();
        order.push(u);
        var nbrs = adj[u];
        for (var a = 0; a < nbrs.length; a++) {
            var w = nbrs[a];
            if (!visited[w]) {
                visited[w] = true;
                parent[w] = u;
                stack.push(w);
            }
        }
    }
    // process nodes bottom-up (reverse discovery order)
    for (var k = order.length - 1; k >= 0; k--) {
        var node = order[k];
        var p = parent[node];
        if (p !== -1) {
            count[p] += count[node];
            res[p] += res[node] + count[node];
        }
    }

    // pass 2: pre-order re-rooting (discovery order guarantees parent first)
    for (var t = 1; t < order.length; t++) {
        var child = order[t];
        var par = parent[child];
        res[child] = res[par] - count[child] + (n - count[child]);
    }

    return res;
};
