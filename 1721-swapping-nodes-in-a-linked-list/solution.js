/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var swapNodes = function(head, k) {
    let front = head;
    for (let i = 1; i < k; i++) front = front.next;
    const first = front;
    let back = head;
    while (front.next) {
        front = front.next;
        back = back.next;
    }
    const t = first.val;
    first.val = back.val;
    back.val = t;
    return head;
};
