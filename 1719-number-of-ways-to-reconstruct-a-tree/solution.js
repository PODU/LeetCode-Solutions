/**
 * @param {number[][]} pairs
 * @return {number}
 */
var checkWays = function(pairs) {
    const adj = new Map();
    const add = (a, b) => {
        let s = adj.get(a);
        if (!s) { s = new Set(); adj.set(a, s); }
        s.add(b);
    };
    for (const [x, y] of pairs) { add(x, y); add(y, x); }

    const n = adj.size;
    let root = -1, rootDeg = -1;
    for (const [u, nb] of adj) {
        if (nb.size > rootDeg) { rootDeg = nb.size; root = u; }
    }
    if (rootDeg !== n - 1) return 0;

    let multiple = false;
    for (const [u, nb] of adj) {
        if (u === root) continue;
        const du = nb.size;
        let parent = -1, pdeg = Infinity;
        for (const v of nb) {
            const dv = adj.get(v).size;
            if (dv >= du && dv < pdeg) { pdeg = dv; parent = v; }
        }
        if (parent === -1) return 0;
        if (pdeg === du) multiple = true;
        const pn = adj.get(parent);
        for (const w of nb) {
            if (w === parent) continue;
            if (!pn.has(w)) return 0;
        }
    }
    return multiple ? 2 : 1;
};
