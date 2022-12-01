/**
 * @param {TreeNode} root
 * @return {number}
 */
// second Minimum Node In a Binary Tree
var findSecondMinimumValue = function(root) {
    const min = root.val;
    let second = -1;
    const dfs = (node) => {
        if (node === null) return;
        if (node.val > min) {
            if (second === -1 || node.val < second) second = node.val;
            return; // deeper values are >= this one, no smaller candidate below
        }
        dfs(node.left);
        dfs(node.right);
    };
    dfs(root);
    return second;
};
