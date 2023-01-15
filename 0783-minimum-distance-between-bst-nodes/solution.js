/**
 * @param {TreeNode} root
 * @return {number}
 */
var minDiffInBST = function(root) {
  let prev = null;
  let min = Infinity;

  const inorder = (node) => {
    if (node === null) return;
    inorder(node.left);
    if (prev !== null) {
      min = Math.min(min, node.val - prev);
    }
    prev = node.val;
    inorder(node.right);
  };

  inorder(root);
  return min;
};
