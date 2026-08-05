/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
// two union-finds (Alice, Bob). Add shared type-3 edges to both
var maxNumEdgesToRemove = function(n, edges) {
    const makeUF = () => {
        const parent = new Int32Array(n + 1);
        for (let i = 0; i <= n; i++) parent[i] = i;
        let comps = n;
        const find = x => {
            while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
            return x;
        };
        const union = (a, b) => {
            a = find(a); b = find(b);
            if (a === b) return false;
            parent[a] = b;
            comps--;
            return true;
        };
        return { union, connected: () => comps === 1 };
    };
    const alice = makeUF(), bob = makeUF();
    let kept = 0;
    for (const [t, u, v] of edges) {
        if (t === 3) {
            const a = alice.union(u, v), b = bob.union(u, v);
            if (a || b) kept++;
        }
    }
    for (const [t, u, v] of edges) {
        if (t === 1 && alice.union(u, v)) kept++;
        else if (t === 2 && bob.union(u, v)) kept++;
    }
    if (!alice.connected() || !bob.connected()) return -1;
    return edges.length - kept;
};
