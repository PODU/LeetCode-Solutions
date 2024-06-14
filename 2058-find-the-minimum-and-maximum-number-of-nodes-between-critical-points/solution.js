/**
 * @param {ListNode} head
 * @return {number[]}
 */
// walk the list tracking the previous, current, and next values. A node
var nodesBetweenCriticalPoints = function(head) {
    let prev = head, cur = head.next, idx = 1;
    let first = -1, last = -1, minD = Infinity;
    while (cur && cur.next) {
        const isMax = cur.val > prev.val && cur.val > cur.next.val;
        const isMin = cur.val < prev.val && cur.val < cur.next.val;
        if (isMax || isMin) {
            if (first < 0) first = idx;
            else minD = Math.min(minD, idx - last);
            last = idx;
        }
        prev = cur; cur = cur.next; idx++;
    }
    if (first < 0 || first === last) return [-1, -1];
    return [minD, last - first];
};
