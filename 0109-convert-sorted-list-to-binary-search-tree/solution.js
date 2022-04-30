/**
 * @param {ListNode} head
 * @return {TreeNode}
 */
var sortedListToBST = function(head) {
  let size = 0;
  for (let node = head; node !== null; node = node.next) size++;

  let curr = head;

  const build = (left, right) => {
    if (left > right) return null;

    const mid = (left + right) >> 1;

    const leftChild = build(left, mid - 1);

    const root = new TreeNode(curr.val);
    root.left = leftChild;
    curr = curr.next;

    root.right = build(mid + 1, right);
    return root;
  };

  return build(0, size - 1);
};
