/**
 * @param {ListNode} head
 * @return {ListNode}
 */
// walk the list. Every 0 marks a boundary; accumulate the sum of the
var mergeNodes = function(head) {
    const dummy = new ListNode(0);
    let tail = dummy;
    let sum = 0;
    for (let cur = head.next; cur; cur = cur.next) {
        if (cur.val === 0) {
            tail.next = new ListNode(sum);
            tail = tail.next;
            sum = 0;
        } else {
            sum += cur.val;
        }
    }
    return dummy.next;
};
