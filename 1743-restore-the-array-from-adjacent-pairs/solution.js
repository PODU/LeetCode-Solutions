/**
 * @param {number[][]} adjacentPairs
 * @return {number[]}
 */
var restoreArray = function(adjacentPairs) {
    const adj = new Map();
    for (const [u, v] of adjacentPairs) {
        if (!adj.has(u)) adj.set(u, []);
        if (!adj.has(v)) adj.set(v, []);
        adj.get(u).push(v);
        adj.get(v).push(u);
    }
    const n = adj.size;
    let start;
    for (const [k, list] of adj) if (list.length === 1) { start = k; break; }

    const res = new Array(n);
    res[0] = start;
    res[1] = adj.get(start)[0];
    for (let i = 2; i < n; i++) {
        const nbrs = adj.get(res[i - 1]);
        res[i] = nbrs[0] === res[i - 2] ? nbrs[1] : nbrs[0];
    }
    return res;
};
