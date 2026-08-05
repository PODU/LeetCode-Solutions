/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var evaluateTree = function(root) {
    if (!root.left && !root.right) return root.val === 1;
    const l = evaluateTree(root.left), r = evaluateTree(root.right);
    return root.val === 2 ? (l || r) : (l && r);
};
