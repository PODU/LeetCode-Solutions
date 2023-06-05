/**
 * @param {TreeNode} root
 * @param {number} limit
 * @return {TreeNode}
 */
// DFS passing the remaining limit. A leaf survives iff its value
var sufficientSubset = function(root, limit) {
    const dfs = (node, need) => {
        if (node === null) return null;
        if (node.left === null && node.right === null) {
            return node.val >= need ? node : null;
        }
        node.left = dfs(node.left, need - node.val);
        node.right = dfs(node.right, need - node.val);
        return (node.left !== null || node.right !== null) ? node : null;
    };
    return dfs(root, limit);
};
