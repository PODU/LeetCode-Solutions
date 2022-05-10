/**
 * @param {TreeNode} root
 * @return {number}
 */
var sumNumbers = function(root) {
  const dfs = (node, cur) => {
    if (node === null) return 0;
    cur = cur * 10 + node.val;
    if (node.left === null && node.right === null) return cur;
    return dfs(node.left, cur) + dfs(node.right, cur);
  };
  return dfs(root, 0);
};
