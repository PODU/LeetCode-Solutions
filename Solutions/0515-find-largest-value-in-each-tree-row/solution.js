/**
 * @param {TreeNode} root
 * @return {number[]}
 */
// BFS level by level, taking the max value of each level
var largestValues = function(root) {
  const res = [];
  if (!root) return res;
  let level = [root];
  while (level.length) {
    let max = -Infinity;
    const next = [];
    for (const node of level) {
      if (node.val > max) max = node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    res.push(max);
    level = next;
  }
  return res;
};
