/**
 * @param {number[]} inorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var buildTree = function(inorder, postorder) {
  const indexOf = new Map();
  for (let i = 0; i < inorder.length; i++) indexOf.set(inorder[i], i);

  let post = postorder.length - 1;

  const build = (left, right) => {
    if (left > right) return null;
    const rootVal = postorder[post--];
    const node = new TreeNode(rootVal);
    const mid = indexOf.get(rootVal);
    node.right = build(mid + 1, right);
    node.left = build(left, mid - 1);
    return node;
  };

  return build(0, inorder.length - 1);
};
