/**
 * @param {ListNode} head
 * @param {number} left
 * @param {number} right
 * @return {ListNode}
 */
var reverseBetween = function(head, left, right) {
    const dummy = new ListNode(0, head);
    let prev = dummy;

    // move `prev` to the node just before position `left`
    for (let i = 1; i < left; i++) {
        prev = prev.next;
    }

    // to the front of the window (head insertion after `prev`)
    const cur = prev.next;
    for (let i = 0; i < right - left; i++) {
        const moved = cur.next;
        cur.next = moved.next;
        moved.next = prev.next;
        prev.next = moved;
    }

    return dummy.next;
};
