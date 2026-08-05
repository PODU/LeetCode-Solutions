/**
 * @param {TreeNode} root
 * @param {TreeNode} subRoot
 * @return {boolean}
 */
var isSubtree = function(root, subRoot) {
    const sameTree = (a, b) => {
        if (a === null && b === null) return true;
        if (a === null || b === null) return false;
        return a.val === b.val &&
               sameTree(a.left, b.left) &&
               sameTree(a.right, b.right);
    };

    const dfs = (node) => {
        if (node === null) return false;
        if (sameTree(node, subRoot)) return true;
        return dfs(node.left) || dfs(node.right);
    };

    return dfs(root);
};
