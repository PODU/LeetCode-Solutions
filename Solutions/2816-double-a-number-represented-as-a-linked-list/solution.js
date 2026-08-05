// each node's new digit is (val*2)%10 plus 1 if the next node's value >= 5 (its
/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var doubleIt = function (head) {
  const extra = head.val >= 5 ? 1 : 0;
  let cur = head;
  while (cur) {
    let val = (cur.val * 2) % 10;
    if (cur.next && cur.next.val >= 5) val += 1;
    cur.val = val;
    cur = cur.next;
  }
  return extra ? new ListNode(1, head) : head;
};
