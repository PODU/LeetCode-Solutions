/**
 * @param {TreeNode} root
 * @return {boolean}
 */
// validate a binary search tree using min/max bound recursion
var isValidBST = function(root) {
  const check = (node, lower, upper) => {
    if (node === null) return true;
    if (lower !== null && node.val <= lower) return false;
    if (upper !== null && node.val >= upper) return false;
    return (
      check(node.left, lower, node.val) &&
      check(node.right, node.val, upper)
    );
  };
  return check(root, null, null);
};
