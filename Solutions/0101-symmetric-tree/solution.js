/**
 * @param {TreeNode} root
 * @return {boolean}
 */
// recursively compare the outer and inner pairs of two subtrees,
var isSymmetric = function(root) {
    if (root === null) return true;

    const isMirror = (left, right) => {
        if (left === null && right === null) return true;
        if (left === null || right === null) return false;
        return left.val === right.val
            && isMirror(left.left, right.right)
            && isMirror(left.right, right.left);
    };

    return isMirror(root.left, root.right);
};
