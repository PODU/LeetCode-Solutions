/**
 * @param {number[]} source
 * @param {number[]} target
 * @param {number[][]} allowedSwaps
 * @return {number}
 */
var minimumHammingDistance = function(source, target, allowedSwaps) {
    const n = source.length;
    const parent = new Int32Array(n);
    for (let i = 0; i < n; i++) parent[i] = i;
    const find = (x) => {
        while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
        return x;
    };
    for (const [a, b] of allowedSwaps) {
        const ra = find(a), rb = find(b);
        if (ra !== rb) parent[ra] = rb;
    }

    // per group, count source values; then decrement using target; leftover = mismatches
    const groups = new Map();
    for (let i = 0; i < n; i++) {
        const r = find(i);
        let m = groups.get(r);
        if (!m) { m = new Map(); groups.set(r, m); }
        m.set(source[i], (m.get(source[i]) || 0) + 1);
    }

    let matched = 0;
    for (let i = 0; i < n; i++) {
        const r = find(i);
        const m = groups.get(r);
        const c = m.get(target[i]) || 0;
        if (c > 0) { m.set(target[i], c - 1); matched++; }
    }
    return n - matched;
};
