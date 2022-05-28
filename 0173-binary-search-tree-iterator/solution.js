/**
 * @param {TreeNode} root
 */
// binary Search Tree Iterator returning nodes in ascending (inorder) order
var BSTIterator = function(root) {
  this.stack = [];
  this._pushLeft(root);
};

/**
 * @param {TreeNode} node
 * @return {void}
 */
BSTIterator.prototype._pushLeft = function(node) {
  while (node) {
    this.stack.push(node);
    node = node.left;
  }
};

/**
 * @return {number} the next smallest element.
 */
BSTIterator.prototype.next = function() {
  const node = this.stack.pop();
  this._pushLeft(node.right);
  return node.val;
};

/**
 * @return {boolean} whether a next element exists.
 */
BSTIterator.prototype.hasNext = function() {
  return this.stack.length > 0;
};
