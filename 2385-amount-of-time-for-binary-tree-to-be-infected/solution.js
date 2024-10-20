/**
 * @param {TreeNode} root
 * @param {number} start
 * @return {number}
 */
var amountOfTime = function(root, start) {
    const adj = new Map();
    const link = (a, b) => {
        if (!adj.has(a)) adj.set(a, []);
        adj.get(a).push(b);
    };
    const build = (node) => {
        if (!node) return;
        for (const c of [node.left, node.right]) {
            if (c) { link(node.val, c.val); link(c.val, node.val); build(c); }
        }
    };
    build(root);
    const seen = new Set([start]);
    let level = -1, q = [start];
    while (q.length) {
        const nq = [];
        level++;
        for (const u of q) {
            for (const v of (adj.get(u) || [])) {
                if (!seen.has(v)) { seen.add(v); nq.push(v); }
            }
        }
        q = nq;
    }
    return level;
};
