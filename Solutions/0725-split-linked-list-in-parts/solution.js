/**
 * @param {ListNode} head
 * @param {number} k
 * @return {Array<ListNode>}
 */
var splitListToParts = function(head, k) {
  let n = 0;
  for (let node = head; node !== null; node = node.next) n++;

  const base = Math.floor(n / k);
  const extra = n % k;

  const result = new Array(k).fill(null);
  let cur = head;
  for (let i = 0; i < k && cur !== null; i++) {
    result[i] = cur;
    const size = base + (i < extra ? 1 : 0);
    for (let j = 1; j < size; j++) cur = cur.next;
    const next = cur.next;
    cur.next = null;
    cur = next;
  }

  return result;
};
