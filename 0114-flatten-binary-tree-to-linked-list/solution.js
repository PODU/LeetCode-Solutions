/**
 * @param {TreeNode} root
 * @return {void}
 */
var flatten = function(root) {
  let curr = root;
  while (curr !== null) {
    if (curr.left !== null) {
      let rightmost = curr.left;
      while (rightmost.right !== null) {
        rightmost = rightmost.right;
      }
      rightmost.right = curr.right;
      curr.right = curr.left;
      curr.left = null;
    }
    curr = curr.right;
  }
};
