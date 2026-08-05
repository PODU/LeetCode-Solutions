/**
 * @param {TreeNode} root
 * @return {number}
 */
// postorder DFS: each call returns the sum of its subtree
var findTilt = function (root) {
  let totalTilt = 0;

  const subtreeSum = (node) => {
    if (node === null) return 0;
    const leftSum = subtreeSum(node.left);
    const rightSum = subtreeSum(node.right);
    totalTilt += Math.abs(leftSum - rightSum);
    return node.val + leftSum + rightSum;
  };

  subtreeSum(root);
  return totalTilt;
};
