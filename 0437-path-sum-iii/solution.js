/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {number}
 */
var pathSum = function(root, targetSum) {
    const prefixCounts = new Map();
    prefixCounts.set(0, 1);

    const dfs = (node, running) => {
        if (node === null) return 0;

        running += node.val;
        let count = prefixCounts.get(running - targetSum) || 0;

        prefixCounts.set(running, (prefixCounts.get(running) || 0) + 1);
        count += dfs(node.left, running);
        count += dfs(node.right, running);
        prefixCounts.set(running, prefixCounts.get(running) - 1);

        return count;
    };

    return dfs(root, 0);
};
