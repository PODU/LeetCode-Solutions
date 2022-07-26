/**
 * @param {TreeNode} root
 * @return {number}
 */
var rob = function(root) {
    const dfs = (node) => {
        if (!node) return [0, 0];
        const left = dfs(node.left);
        const right = dfs(node.right);
        const robThis = node.val + left[1] + right[1];
        const skipThis = Math.max(left[0], left[1]) + Math.max(right[0], right[1]);
        return [robThis, skipThis];
    };
    const [robRoot, skipRoot] = dfs(root);
    return Math.max(robRoot, skipRoot);
};
