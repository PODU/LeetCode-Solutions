/**
 * @param {ListNode[]} lists
 * @return {ListNode}
 */
// merge k sorted linked lists using divide-and-conquer pairwise merging
var mergeKLists = function (lists) {
  if (lists === null || lists.length === 0) return null;

  const mergeTwo = (a, b) => {
    const dummy = new ListNode(0);
    let tail = dummy;
    while (a !== null && b !== null) {
      if (a.val <= b.val) {
        tail.next = a;
        a = a.next;
      } else {
        tail.next = b;
        b = b.next;
      }
      tail = tail.next;
    }
    tail.next = a !== null ? a : b;
    return dummy.next;
  };

  let interval = 1;
  const n = lists.length;
  while (interval < n) {
    for (let i = 0; i + interval < n; i += interval * 2) {
      lists[i] = mergeTwo(lists[i], lists[i + interval]);
    }
    interval *= 2;
  }

  return lists[0];
};
