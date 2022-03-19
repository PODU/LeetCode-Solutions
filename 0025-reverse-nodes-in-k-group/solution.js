/**
 * @param {ListNode} head
 * @param {number} k
 * @return {ListNode}
 */
// iterative in-place reversal. For each group, walk k nodes
var reverseKGroup = function(head, k) {
    const dummy = new ListNode(0, head);
    let groupPrev = dummy;

    while (true) {
        // find the k-th node from groupPrev; bail out if fewer than k remain
        let kth = groupPrev;
        for (let i = 0; i < k && kth !== null; i++) {
            kth = kth.next;
        }
        if (kth === null) break;

        const groupNext = kth.next;

        let prev = groupNext;
        let curr = groupPrev.next;
        while (curr !== groupNext) {
            const next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }

        // and the old group head becomes the new groupPrev
        const newGroupPrev = groupPrev.next;
        groupPrev.next = kth;
        groupPrev = newGroupPrev;
    }

    return dummy.next;
};
