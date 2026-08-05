/**
 * @param {ListNode} head
 * @return {ListNode}
 */
// remove Duplicates from Sorted List
var deleteDuplicates = function(head) {
    let cur = head;

    while (cur && cur.next) {
        if (cur.next.val === cur.val) {
            cur.next = cur.next.next;
        } else {
            cur = cur.next;
        }
    }

    return head;
};
