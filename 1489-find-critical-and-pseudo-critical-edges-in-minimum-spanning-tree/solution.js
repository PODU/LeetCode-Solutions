/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number[][]}
 */
// kruskal base MST weight W. Per edge e: excluding e raises the
var findCriticalAndPseudoCriticalEdges = function(n, edges) {
    const m = edges.length;
    const order = Array.from({ length: m }, (_, i) => i)
        .sort((a, b) => edges[a][2] - edges[b][2]);

    const mstWeight = (skip, force) => {
        const parent = new Int32Array(n);
        const size = new Int32Array(n).fill(1);
        for (let i = 0; i < n; i++) parent[i] = i;
        const find = x => {
            while (parent[x] !== x) {
                parent[x] = parent[parent[x]];
                x = parent[x];
            }
            return x;
        };
        const union = (a, b) => {
            a = find(a); b = find(b);
            if (a === b) return false;
            if (size[a] < size[b]) [a, b] = [b, a];
            parent[b] = a;
            size[a] += size[b];
            return true;
        };
        let weight = 0, used = 0;
        if (force !== -1) {
            union(edges[force][0], edges[force][1]);
            weight += edges[force][2];
            used++;
        }
        for (const i of order) {
            if (i === skip || i === force) continue;
            if (union(edges[i][0], edges[i][1])) {
                weight += edges[i][2];
                used++;
            }
        }
        return used === n - 1 ? weight : Infinity;
    };

    const base = mstWeight(-1, -1);
    const critical = [], pseudo = [];
    for (let i = 0; i < m; i++) {
        if (mstWeight(i, -1) > base) critical.push(i);
        else if (mstWeight(-1, i) === base) pseudo.push(i);
    }
    return [critical, pseudo];
};
