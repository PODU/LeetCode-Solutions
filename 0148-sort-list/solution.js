/**
 * @param {ListNode} head
 * @return {ListNode}
 */
// top-down merge sort on a singly linked list
var sortList = function(head) {
  if (!head || !head.next) return head;

  // split the list into two halves; slow ends at the tail of the first half
  let slow = head;
  let fast = head.next;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  const second = slow.next;
  slow.next = null;

  const left = sortList(head);
  const right = sortList(second);
  return merge(left, right);
};

/**
 * @param {ListNode} a
 * @param {ListNode} b
 * @return {ListNode}
 */
function merge(a, b) {
  const dummy = new ListNode(0);
  let tail = dummy;

  while (a && b) {
    if (a.val <= b.val) {
      tail.next = a;
      a = a.next;
    } else {
      tail.next = b;
      b = b.next;
    }
    tail = tail.next;
  }
  tail.next = a || b;

  return dummy.next;
}
