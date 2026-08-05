/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
// post-order DFS returning [depth, lcaOfDeepest] per subtree. If the
var subtreeWithAllDeepest = function(root) {
    const dfs = (node) => {
        if (node === null) return [0, null];
        const [ld, lnode] = dfs(node.left);
        const [rd, rnode] = dfs(node.right);
        if (ld === rd) return [ld + 1, node];
        return ld > rd ? [ld + 1, lnode] : [rd + 1, rnode];
    };
    return dfs(root)[1];
};
