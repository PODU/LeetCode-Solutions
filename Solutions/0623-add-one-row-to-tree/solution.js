/**
 * @param {TreeNode} root
 * @param {number} val
 * @param {number} depth
 * @return {TreeNode}
 */
var addOneRow = function (root, val, depth) {
  if (depth === 1) {
    var newRoot = new TreeNode(val);
    newRoot.left = root;
    return newRoot;
  }

  var dfs = function (node, curDepth) {
    if (node === null) return;
    if (curDepth === depth - 1) {
      var left = new TreeNode(val);
      left.left = node.left;
      node.left = left;

      var right = new TreeNode(val);
      right.right = node.right;
      node.right = right;
      return;
    }
    dfs(node.left, curDepth + 1);
    dfs(node.right, curDepth + 1);
  };

  dfs(root, 1);
  return root;
};
