/**
 * @param {number[][]} stones
 * @return {number}
 */
var removeStones = function(stones) {
    const parent = new Map();
    const find = (x) => {
        if (!parent.has(x)) parent.set(x, x);
        let root = x;
        while (parent.get(root) !== root) root = parent.get(root);
        while (parent.get(x) !== root) {
            const nxt = parent.get(x);
            parent.set(x, root);
            x = nxt;
        }
        return root;
    };
    const union = (a, b) => {
        const ra = find(a), rb = find(b);
        if (ra !== rb) parent.set(ra, rb);
    };

    for (const [r, c] of stones) {
        union(r, c + 10001);
    }

    const roots = new Set();
    for (const [r] of stones) {
        roots.add(find(r));
    }
    return stones.length - roots.size;
};
