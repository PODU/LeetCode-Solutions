/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} queries
 * @return {number[]}
 */
var countPairs = function(n, edges, queries) {
    const deg = new Int32Array(n + 1);
    const shared = new Map();
    for (const [u, v] of edges) {
        deg[u]++; deg[v]++;
        const a = Math.min(u, v), b = Math.max(u, v);
        const key = a * (n + 1) + b;
        shared.set(key, (shared.get(key) || 0) + 1);
    }
    const sorted = Array.from({ length: n }, (_, i) => deg[i + 1]).sort((x, y) => x - y);

    return queries.map((q) => {
        // pairs with deg[a]+deg[b] > q
        let total = 0, l = 0, r = n - 1;
        while (l < r) {
            if (sorted[l] + sorted[r] > q) { total += r - l; r--; }
            else l++;
        }
        for (const [key, w] of shared) {
            const a = Math.floor(key / (n + 1)), b = key % (n + 1);
            const s = deg[a] + deg[b];
            if (s > q && s - w <= q) total--;
        }
        return total;
    });
};
