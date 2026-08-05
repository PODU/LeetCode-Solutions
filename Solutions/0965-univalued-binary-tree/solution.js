/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isUnivalTree = function(root) {
    const target = root.val;
    const dfs = (node) => {
        if (node === null) return true;
        return node.val === target && dfs(node.left) && dfs(node.right);
    };
    return dfs(root);
};
