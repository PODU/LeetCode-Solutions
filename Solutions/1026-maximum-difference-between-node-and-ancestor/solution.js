/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxAncestorDiff = function(root) {
    let best = 0;

    const dfs = (node, lo, hi) => {
        if (node === null) return;
        best = Math.max(best, Math.abs(node.val - lo), Math.abs(node.val - hi));
        lo = Math.min(lo, node.val);
        hi = Math.max(hi, node.val);
        dfs(node.left, lo, hi);
        dfs(node.right, lo, hi);
    };

    dfs(root, root.val, root.val);
    return best;
};
