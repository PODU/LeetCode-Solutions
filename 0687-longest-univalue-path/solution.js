/**
 * @param {TreeNode} root
 * @return {number} number of edges in the longest univalue path
 */
var longestUnivaluePath = function(root) {
  let best = 0;

  const dfs = (node) => {
    if (node === null) return 0;
    const leftLen = dfs(node.left);
    const rightLen = dfs(node.right);
    let leftArm = 0;
    let rightArm = 0;
    if (node.left !== null && node.left.val === node.val) {
      leftArm = leftLen + 1;
    }
    if (node.right !== null && node.right.val === node.val) {
      rightArm = rightLen + 1;
    }
    best = Math.max(best, leftArm + rightArm);
    return Math.max(leftArm, rightArm);
  };

  dfs(root);
  return best;
};
