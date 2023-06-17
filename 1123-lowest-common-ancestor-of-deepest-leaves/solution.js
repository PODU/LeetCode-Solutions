/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
// post-order DFS returning [depth, lca]. Equal child depths make
var lcaDeepestLeaves = function(root) {
    const dfs = (node) => {
        if (node === null) return [0, null];
        const [dl, ll] = dfs(node.left);
        const [dr, lr] = dfs(node.right);
        if (dl === dr) return [dl + 1, node];
        return dl > dr ? [dl + 1, ll] : [dr + 1, lr];
    };
    return dfs(root)[1];
};
