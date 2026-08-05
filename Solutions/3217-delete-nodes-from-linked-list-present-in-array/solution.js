// value is present. O(n + m)
/**
 * @param {number[]} nums
 * @param {ListNode} head
 * @return {ListNode}
 */
var modifiedList = function (nums, head) {
  const set = new Set(nums);
  const dummy = new ListNode(0, head);
  let cur = dummy;
  while (cur.next) {
    if (set.has(cur.next.val)) cur.next = cur.next.next;
    else cur = cur.next;
  }
  return dummy.next;
};
