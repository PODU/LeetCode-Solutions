/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number} t
 * @param {number} target
 * @return {number}
 */
var frogPosition = function(n, edges, t, target) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of edges) {
        adj[a].push(b);
        adj[b].push(a);
    }

    let answer = 0;
    const dfs = (node, parent, depth, prob) => {
        const nexts = adj[node].filter(x => x !== parent);
        if (node === target) {
            if (depth === t || (depth < t && nexts.length === 0)) {
                answer = prob;
            }
            return;
        }
        if (depth >= t) return;
        for (const next of nexts) {
            dfs(next, node, depth + 1, prob / nexts.length);
        }
    };
    dfs(1, 0, 0, 1);
    return answer;
};
