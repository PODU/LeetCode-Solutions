/**
 * @param {ListNode} head
 * @param {number} x
 * @return {ListNode}
 */
var partition = function(head, x) {
  const lessDummy = new ListNode(0);
  const geDummy = new ListNode(0);
  let less = lessDummy;
  let ge = geDummy;

  for (let node = head; node !== null; node = node.next) {
    if (node.val < x) {
      less.next = node;
      less = node;
    } else {
      ge.next = node;
      ge = node;
    }
  }

  ge.next = null; // terminate the greater-or-equal chain
  less.next = geDummy.next; // splice ge chain after less chain
  return lessDummy.next;
};
