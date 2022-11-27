/**
 * @param {TreeNode} root
 * @return {number}
 */
var widthOfBinaryTree = function(root) {
  if (!root) return 0;
  let max = 0n;
  let level = [[root, 0n]];
  while (level.length > 0) {
    const first = level[0][1];
    const last = level[level.length - 1][1];
    const width = last - first + 1n;
    if (width > max) max = width;
    const next = [];
    for (const [node, idx] of level) {
      const norm = idx - first;
      if (node.left) next.push([node.left, norm * 2n]);
      if (node.right) next.push([node.right, norm * 2n + 1n]);
    }
    level = next;
  }
  return Number(max);
};
