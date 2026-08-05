/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var convertBST = function(root) {
  let runningSum = 0;

  const traverse = (node) => {
    if (node === null) return;
    traverse(node.right);
    runningSum += node.val;
    node.val = runningSum;
    traverse(node.left);
  };

  traverse(root);
  return root;
};
