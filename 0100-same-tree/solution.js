/**
 * @param {TreeNode} p
 * @param {TreeNode} q
 * @return {boolean}
 */
// determine whether two binary trees are structurally identical with equal node values
var isSameTree = function(p, q) {
  if (p === null && q === null) return true;
  if (p === null || q === null || p.val !== q.val) return false;
  return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
};
