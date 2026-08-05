/**
 * @param {Node} head
 * @return {Node}
 */
var copyRandomList = function(head) {
    if (head === null) return null;

    // pass 1: insert a clone after each original node
    for (let cur = head; cur !== null; cur = cur.next.next) {
        const copy = new Node(cur.val, cur.next, null);
        cur.next = copy;
    }

    for (let cur = head; cur !== null; cur = cur.next.next) {
        if (cur.random !== null) {
            cur.next.random = cur.random.next;
        }
    }

    // pass 3: split the interleaved list back into two
    const newHead = head.next;
    for (let cur = head; cur !== null; cur = cur.next) {
        const copy = cur.next;
        cur.next = copy.next;
        copy.next = copy.next !== null ? copy.next.next : null;
    }

    return newHead;
};
