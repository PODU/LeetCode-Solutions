/**
 * @param {number} k
 * @param {number[][]} rowConditions
 * @param {number[][]} colConditions
 * @return {number[][]}
 */
var buildMatrix = function(k, rowConditions, colConditions) {
    const topo = (conds) => {
        const adj = Array.from({ length: k + 1 }, () => []);
        const indeg = new Array(k + 1).fill(0);
        for (const [a, b] of conds) { adj[a].push(b); indeg[b]++; }
        const q = [];
        for (let v = 1; v <= k; v++) if (indeg[v] === 0) q.push(v);
        const order = [];
        let head = 0;
        while (head < q.length) {
            const u = q[head++];
            order.push(u);
            for (const v of adj[u]) if (--indeg[v] === 0) q.push(v);
        }
        return order.length === k ? order : null;
    };
    const rowOrder = topo(rowConditions);
    const colOrder = topo(colConditions);
    if (!rowOrder || !colOrder) return [];

    const rowPos = new Array(k + 1), colPos = new Array(k + 1);
    rowOrder.forEach((v, i) => rowPos[v] = i);
    colOrder.forEach((v, i) => colPos[v] = i);
    const mat = Array.from({ length: k }, () => new Array(k).fill(0));
    for (let v = 1; v <= k; v++) mat[rowPos[v]][colPos[v]] = v;
    return mat;
};
