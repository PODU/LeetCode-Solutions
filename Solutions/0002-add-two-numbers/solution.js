/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
// elementary addition over linked lists with carry
var addTwoNumbers = function (l1, l2) {
  const dummy = new ListNode(0);
  let cur = dummy, carry = 0;
  while (l1 || l2 || carry) {
    const sum = (l1 ? l1.val : 0) + (l2 ? l2.val : 0) + carry;
    carry = (sum / 10) | 0;
    cur.next = new ListNode(sum % 10);
    cur = cur.next;
    if (l1) l1 = l1.next;
    if (l2) l2 = l2.next;
  }
  return dummy.next;
};
