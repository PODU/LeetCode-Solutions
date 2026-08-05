// descending and return the k-th, or -1 if fewer than k exist
/**
 * @param {TreeNode} root
 * @param {number} k
 * @return {number}
 */
var kthLargestPerfectSubtree = function (root, k) {
  const sizes = [];
  const dfs = (node) => {
    if (!node) return 0;
    const lh = dfs(node.left), rh = dfs(node.right);
    if (lh === -1 || rh === -1 || lh !== rh) return -1;
    const h = lh + 1;
    sizes.push((1 << h) - 1);
    return h;
  };
  dfs(root);
  sizes.sort((a, b) => b - a);
  return k <= sizes.length ? sizes[k - 1] : -1;
};
