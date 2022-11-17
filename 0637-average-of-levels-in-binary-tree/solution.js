/**
 * @param {TreeNode} root
 * @return {number[]}
 */
var averageOfLevels = function(root) {
  const averages = [];
  if (root === null) return averages;

  let queue = [root];

  while (queue.length > 0) {
    let sum = 0;
    const count = queue.length;
    const next = [];

    for (let i = 0; i < count; i++) {
      const node = queue[i];
      sum += node.val;
      if (node.left !== null) next.push(node.left);
      if (node.right !== null) next.push(node.right);
    }

    averages.push(sum / count);
    queue = next;
  }

  return averages;
};
