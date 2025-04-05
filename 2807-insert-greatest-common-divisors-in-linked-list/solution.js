/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var insertGreatestCommonDivisors = function (head) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  let cur = head;
  while (cur && cur.next) {
    const node = new ListNode(gcd(cur.val, cur.next.val), cur.next);
    cur.next = node;
    cur = node.next;
  }
  return head;
};
