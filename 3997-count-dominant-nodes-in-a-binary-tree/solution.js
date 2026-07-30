// definition for a binary tree node
/**
 * @param {TreeNode} root
 * @return {number}
 */
var countDominantNodes = function (root) {
  let count = 0;
  const dfs = (node) => {
    if (!node) return 0;
    const l = dfs(node.left);
    const r = dfs(node.right);
    const mx = Math.max(node.val, l, r);
    if (node.val === mx) count++;
    return mx;
  };
  dfs(root);
  return count;
};
