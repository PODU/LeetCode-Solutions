/**
 * @param {number[]} vals
 * @param {number[][]} edges
 * @return {number}
 */
var numberOfGoodPaths = function(vals, edges) {
    const n = vals.length;
    const parent = new Array(n), maxVal = vals.slice(), cnt = new Array(n).fill(1);
    for (let i = 0; i < n; i++) parent[i] = i;
    const find = (x) => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };

    edges.sort((e1, e2) => Math.max(vals[e1[0]], vals[e1[1]]) - Math.max(vals[e2[0]], vals[e2[1]]));
    let ans = n;
    for (const [a, b] of edges) {
        const ra = find(a), rb = find(b);
        const va = maxVal[ra], vb = maxVal[rb];
        if (va === vb) {
            ans += cnt[ra] * cnt[rb];
            parent[rb] = ra;
            cnt[ra] += cnt[rb];
        } else if (va > vb) {
            parent[rb] = ra; // ra keeps its larger max and count
        } else {
            parent[ra] = rb;
        }
    }
    return ans;
};
