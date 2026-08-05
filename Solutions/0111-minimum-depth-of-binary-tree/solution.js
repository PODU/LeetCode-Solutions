/**
 * @param {TreeNode} root
 * @return {number}
 */
var minDepth = function(root) {
  if (root === null) return 0;

  let queue = [root];
  let depth = 1;

  while (queue.length > 0) {
    const next = [];
    for (const node of queue) {
      if (node.left === null && node.right === null) return depth;
      if (node.left !== null) next.push(node.left);
      if (node.right !== null) next.push(node.right);
    }
    queue = next;
    depth++;
  }

  return depth;
};
