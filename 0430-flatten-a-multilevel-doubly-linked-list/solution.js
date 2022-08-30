/**
 * @param {Node} head
 * @return {Node}
 */
var flatten = function(head) {
    let cur = head;
    while (cur) {
        if (cur.child) {
            const next = cur.next;
            const child = cur.child;

            cur.next = child;
            child.prev = cur;
            cur.child = null;

            // find the tail of the child sublist
            let tail = child;
            while (tail.next) tail = tail.next;

            // reconnect the saved next after the child's tail
            tail.next = next;
            if (next) next.prev = tail;
        }
        cur = cur.next;
    }
    return head;
};
