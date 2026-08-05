/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);
    const find = (x) => {
        while (parent[x] !== x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    for (const [a, b] of pairs) {
        parent[find(a)] = find(b);
    }

    const groups = new Map(); // root -> indices
    for (let i = 0; i < n; i++) {
        const r = find(i);
        if (!groups.has(r)) groups.set(r, []);
        groups.get(r).push(i);
    }

    const out = new Array(n);
    for (const indices of groups.values()) {
        const chars = indices.map(i => s[i]).sort();
        indices.forEach((idx, k) => out[idx] = chars[k]);
    }
    return out.join('');
};
