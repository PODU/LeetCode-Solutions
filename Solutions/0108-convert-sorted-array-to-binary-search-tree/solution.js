/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
// convert Sorted Array to Binary Search Tree
var sortedArrayToBST = function(nums) {
  const build = (left, right) => {
    if (left > right) return null;
    const mid = (left + right) >> 1;
    const node = new TreeNode(nums[mid]);
    node.left = build(left, mid - 1);
    node.right = build(mid + 1, right);
    return node;
  };

  return build(0, nums.length - 1);
};
