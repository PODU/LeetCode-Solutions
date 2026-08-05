/**
 * @param {TreeNode[]} trees
 * @return {TreeNode}
 */
var canMerge = function(trees) {
    const n = trees.length;
    const rootMap = new Map(); // root value -> root node
    const leafChildCount = new Map(); // value -> times it appears as a child leaf
    for (const t of trees) {
        rootMap.set(t.val, t);
        for (const child of [t.left, t.right]) {
            if (child) leafChildCount.set(child.val, (leafChildCount.get(child.val) || 0) + 1);
        }
    }

    let finalRoot = null;
    for (const t of trees) {
        if (!leafChildCount.has(t.val)) {
            if (finalRoot) return null; // more than one candidate
            finalRoot = t;
        }
    }
    if (!finalRoot) return null;

    let used = 1; // finalRoot itself
    const stack = [[finalRoot, -Infinity, Infinity]];
    while (stack.length) {
        const [node, lo, hi] = stack.pop();
        if (!node) continue;
        if (node.val <= lo || node.val >= hi) return null;
        if (!node.left && !node.right && rootMap.has(node.val) && rootMap.get(node.val) !== finalRoot) {
            const sub = rootMap.get(node.val);
            rootMap.delete(node.val);
            used++;
            node.left = sub.left;
            node.right = sub.right;
        }
        stack.push([node.left, lo, node.val]);
        stack.push([node.right, node.val, hi]);
    }

    return used === n ? finalRoot : null;
};
