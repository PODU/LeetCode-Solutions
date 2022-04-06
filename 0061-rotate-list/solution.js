/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
var rotateRight = function(head, k) {
    if (head === null || head.next === null || k === 0) return head;

    let length = 1;
    let tail = head;
    while (tail.next !== null) {
        tail = tail.next;
        length++;
    }

    k %= length;
    if (k === 0) return head; // no effective rotation

    // close into a ring
    tail.next = head;

    // new tail is at position (length - k) from the head (1-indexed step count)
    let stepsToNewTail = length - k;
    let newTail = head;
    while (--stepsToNewTail > 0) {
        newTail = newTail.next;
    }

    const newHead = newTail.next;
    newTail.next = null; // break the ring
    return newHead;
};
