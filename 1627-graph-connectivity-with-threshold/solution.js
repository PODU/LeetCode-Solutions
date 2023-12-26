/**
 * @param {number} n
 * @param {number} threshold
 * @param {number[][]} queries
 * @return {boolean[]}
 */
// union-find. For every z in (threshold, n], union all its multiples;
var areConnected = function(n, threshold, queries) {
    const parent = new Int32Array(n + 1);
    for (let i = 0; i <= n; i++) parent[i] = i;
    const find = x => {
        while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
        return x;
    };
    const union = (a, b) => { parent[find(a)] = find(b); };
    for (let z = threshold + 1; z <= n; z++) {
        for (let m = 2 * z; m <= n; m += z) union(z, m);
    }
    return queries.map(([a, b]) => find(a) === find(b));
};
