/**
 * @param {number[][]} descriptions
 * @return {TreeNode}
 */
var createBinaryTree = function(descriptions) {
    const nodes = new Map();
    const children = new Set();
    const get = (v) => {
        if (!nodes.has(v)) nodes.set(v, new TreeNode(v));
        return nodes.get(v);
    };
    for (const [p, c, isLeft] of descriptions) {
        const parent = get(p), child = get(c);
        if (isLeft) parent.left = child; else parent.right = child;
        children.add(c);
    }
    for (const [p] of descriptions) {
        if (!children.has(p)) return nodes.get(p);
    }
    return null;
};
