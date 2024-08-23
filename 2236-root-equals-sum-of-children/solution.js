/**
 * @param {TreeNode} root
 * @return {boolean}
 */
// the tree has exactly root, left, and right; check root.val equals the
var checkTree = function(root) {
    return root.val === root.left.val + root.right.val;
};
