/**
 * @param {number} n
 * @param {number[][]} edges
 * @return {number}
 */
// nodes in the same connected component are reachable; nodes in different
var countPairs = function(n, edges) {
    const parent = new Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    const size = new Array(n).fill(1);
    for (const [a, b] of edges) {
        const ra = find(a), rb = find(b);
        if (ra !== rb) { parent[ra] = rb; size[rb] += size[ra]; }
    }
    let ans = 0, seen = 0;
    for (let i = 0; i < n; i++) {
        if (find(i) === i) { // component root
            ans += size[i] * seen;
            seen += size[i];
        }
    }
    return ans;
};
