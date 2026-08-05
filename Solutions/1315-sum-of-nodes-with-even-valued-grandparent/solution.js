/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumEvenGrandparent = function(root) {
    let total = 0;
    const dfs = (node) => {
        if (node === null) return;
        if (node.val % 2 === 0) {
            for (const child of [node.left, node.right]) {
                if (child !== null) {
                    if (child.left !== null) total += child.left.val;
                    if (child.right !== null) total += child.right.val;
                }
            }
        }
        dfs(node.left);
        dfs(node.right);
    };
    dfs(root);
    return total;
};
