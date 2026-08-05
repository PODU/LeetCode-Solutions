/**
 * @param {TreeNode} root
 * @return {number}
 */
// post-order DFS returning [subtreeSum, subtreeCount]. At each node, if its
var averageOfSubtree = function(root) {
    let count = 0;
    const dfs = (node) => {
        if (!node) return [0, 0];
        const [ls, lc] = dfs(node.left);
        const [rs, rc] = dfs(node.right);
        const sum = ls + rs + node.val, cnt = lc + rc + 1;
        if (Math.floor(sum / cnt) === node.val) count++;
        return [sum, cnt];
    };
    dfs(root);
    return count;
};
