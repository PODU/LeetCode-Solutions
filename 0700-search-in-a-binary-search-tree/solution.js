/**
 * @param {TreeNode} root
 * @param {number} val
 * @return {TreeNode}
 */
var searchBST = function(root, val) {
  let node = root;
  while (node !== null && node.val !== val) {
    node = val < node.val ? node.left : node.right;
  }
  return node;
};
