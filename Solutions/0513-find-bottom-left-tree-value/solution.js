/**
 * @param {TreeNode} root
 * @return {number}
 */
var findBottomLeftValue = function(root) {
  let queue = [root];
  let node = root;
  let head = 0;
  while (head < queue.length) {
    node = queue[head++];
    if (node.right) queue.push(node.right);
    if (node.left) queue.push(node.left);
  }
  return node.val;
};
