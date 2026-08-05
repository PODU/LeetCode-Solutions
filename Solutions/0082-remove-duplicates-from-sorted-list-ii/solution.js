/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var deleteDuplicates = function(head) {
    const dummy = new ListNode(0, head);
    let prev = dummy;
    let cur = head;

    while (cur) {
        if (cur.next && cur.next.val === cur.val) {
            const val = cur.val;
            while (cur && cur.val === val) cur = cur.next;
            prev.next = cur;
        } else {
            prev = cur;
            cur = cur.next;
        }
    }

    return dummy.next;
};
