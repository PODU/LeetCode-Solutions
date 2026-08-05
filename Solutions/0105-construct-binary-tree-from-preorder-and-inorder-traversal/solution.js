/**
 * @param {number[]} preorder
 * @param {number[]} inorder
 * @return {TreeNode}
 */
var buildTree = function(preorder, inorder) {
  const indexOf = new Map();
  for (let i = 0; i < inorder.length; i++) indexOf.set(inorder[i], i);

  let pre = 0;

  const build = (left, right) => {
    if (left > right) return null;
    const rootVal = preorder[pre++];
    const node = new TreeNode(rootVal);
    const mid = indexOf.get(rootVal);
    node.left = build(left, mid - 1);
    node.right = build(mid + 1, right);
    return node;
  };

  return build(0, inorder.length - 1);
};
