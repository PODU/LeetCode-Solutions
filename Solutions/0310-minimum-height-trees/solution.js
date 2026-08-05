/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[]}
 */
var findMinHeightTrees = function(n, edges) {
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    var adj = new Array(n);
    var degree = new Array(n).fill(0);
    for (var i = 0; i < n; i++) adj[i] = [];

    for (var e = 0; e < edges.length; e++) {
        var u = edges[e][0];
        var v = edges[e][1];
        adj[u].push(v);
        adj[v].push(u);
        degree[u]++;
        degree[v]++;
    }

    var leaves = [];
    for (var j = 0; j < n; j++) {
        if (degree[j] === 1) leaves.push(j);
    }

    var remaining = n;
    while (remaining > 2) {
        var next = [];
        remaining -= leaves.length;
        for (var l = 0; l < leaves.length; l++) {
            var leaf = leaves[l];
            var neighbors = adj[leaf];
            for (var k = 0; k < neighbors.length; k++) {
                var nb = neighbors[k];
                if (--degree[nb] === 1) next.push(nb);
            }
        }
        leaves = next;
    }

    return leaves;
};
