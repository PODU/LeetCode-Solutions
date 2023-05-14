/**
 * @param {TreeNode} root
 * @return {number}
 */
// DFS carrying the accumulated value (acc * 2 + bit); add at
var sumRootToLeaf = function(root) {
    const dfs = (node, acc) => {
        if (node === null) return 0;
        acc = acc * 2 + node.val;
        if (node.left === null && node.right === null) return acc;
        return dfs(node.left, acc) + dfs(node.right, acc);
    };
    return dfs(root, 0);
};
