/**
 * @param {TreeNode} root
 * @param {number[]} queries
 * @return {number[]}
 */
var treeQueries = function(root, queries) {
    const height = new Map(); // node -> subtree height in edges (leaf = 0)
    const post = [[root, false]];
    while (post.length) {
        const [node, processed] = post.pop();
        if (!node) continue;
        if (processed) {
            const hl = node.left ? height.get(node.left) : -1;
            const hr = node.right ? height.get(node.right) : -1;
            height.set(node, 1 + Math.max(hl, hr));
        } else {
            post.push([node, true]);
            if (node.left) post.push([node.left, false]);
            if (node.right) post.push([node.right, false]);
        }
    }

    const res = new Map(); // node.val -> tree height after removing its subtree
    const stack = [[root, 0, 0]]; // node, depth, outer
    while (stack.length) {
        const [node, depth, outer] = stack.pop();
        res.set(node.val, outer);
        const L = node.left, R = node.right;
        const hL = L ? height.get(L) : -1;
        const hR = R ? height.get(R) : -1;
        if (L) {
            const best = Math.max(outer, depth, R ? depth + 1 + hR : depth);
            stack.push([L, depth + 1, best]);
        }
        if (R) {
            const best = Math.max(outer, depth, L ? depth + 1 + hL : depth);
            stack.push([R, depth + 1, best]);
        }
    }
    return queries.map((q) => res.get(q));
};
