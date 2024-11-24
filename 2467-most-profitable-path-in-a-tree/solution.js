/**
 * @param {number[][]} edges
 * @param {number} bob
 * @param {number[]} amount
 * @return {number}
 */
var mostProfitablePath = function(edges, bob, amount) {
    const n = amount.length;
    const adj = Array.from({ length: n }, () => []);
    for (const [a, b] of edges) { adj[a].push(b); adj[b].push(a); }

    // BFS from 0 to get parent + order
    const parent = new Array(n).fill(-1);
    const visited = new Array(n).fill(false);
    visited[0] = true;
    let queue = [0];
    while (queue.length) {
        const next = [];
        for (const u of queue) for (const v of adj[u]) if (!visited[v]) {
            visited[v] = true; parent[v] = u; next.push(v);
        }
        queue = next;
    }

    // bob's arrival times along his path to 0
    const bobTime = new Array(n).fill(Infinity);
    let node = bob, t = 0;
    bobTime[bob] = 0;
    while (node !== 0) { node = parent[node]; t++; bobTime[node] = t; }

    // alice DFS: [node, parent, depth, incomeBefore]
    let best = -Infinity;
    const stack = [[0, -1, 0, 0]];
    while (stack.length) {
        const [u, par, depth, inc] = stack.pop();
        let gain;
        if (depth < bobTime[u]) gain = amount[u];
        else if (depth === bobTime[u]) gain = amount[u] / 2;
        else gain = 0;
        const income = inc + gain;
        let isLeaf = true;
        for (const v of adj[u]) if (v !== par) { isLeaf = false; stack.push([v, u, depth + 1, income]); }
        if (isLeaf) best = Math.max(best, income);
    }
    return best;
};
