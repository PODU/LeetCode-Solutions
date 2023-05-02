/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
// appending means val can only displace nodes on the RIGHT spine
var insertIntoMaxTree = function(root, val) {
    if (root === null || val > root.val) {
        return new TreeNode(val, root, null);
    }
    let node = root;
    while (node.right !== null && node.right.val > val) {
        node = node.right;
    }
    node.right = new TreeNode(val, node.right, null);
    return root;
};
