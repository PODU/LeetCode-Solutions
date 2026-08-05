/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var removeNodes = function(head) {
    // reverse
    let prev = null, cur = head;
    while (cur) { const nxt = cur.next; cur.next = prev; prev = cur; cur = nxt; }
    let max = 0, keptHead = null;
    cur = prev;
    while (cur) {
        const nxt = cur.next;
        if (cur.val >= max) { max = cur.val; cur.next = keptHead; keptHead = cur; }
        cur = nxt;
    }
    return keptHead;
};
