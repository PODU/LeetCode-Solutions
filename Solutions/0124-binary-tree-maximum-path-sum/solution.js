/**
 * @param {TreeNode} root
 * @return {number}
 */
// binary Tree Maximum Path Sum — max path sum between any two nodes
var maxPathSum = function(root) {
  let best = -Infinity;
  const gain = function(node) {
    if (node === null) return 0;
    const left = Math.max(0, gain(node.left));
    const right = Math.max(0, gain(node.right));
    if (node.val + left + right > best) best = node.val + left + right;
    return node.val + Math.max(left, right);
  };
  gain(root);
  return best;
};
