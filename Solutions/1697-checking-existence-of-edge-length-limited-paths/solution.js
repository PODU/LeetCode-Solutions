/**
 * @param {number} n
 * @param {number[][]} edgeList
 * @param {number[][]} queries
 * @return {boolean[]}
 */
// offline union-find. Sort edges by distance and queries by limit
var distanceLimitedPathsExist = function(n, edgeList, queries) {
    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    const union = (a, b) => { parent[find(a)] = find(b); };

    const edges = [...edgeList].sort((a, b) => a[2] - b[2]);
    const q = queries.map(([p, r, limit], i) => [p, r, limit, i]).sort((a, b) => a[2] - b[2]);
    const ans = new Array(queries.length);
    let ei = 0;
    for (const [p, r, limit, i] of q) {
        while (ei < edges.length && edges[ei][2] < limit) {
            union(edges[ei][0], edges[ei][1]);
            ei++;
        }
        ans[i] = find(p) === find(r);
    }
    return ans;
};
