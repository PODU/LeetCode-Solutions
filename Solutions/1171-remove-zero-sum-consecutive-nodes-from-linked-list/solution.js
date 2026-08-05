/**
 * @param {ListNode} head
 * @return {ListNode}
 */
// prefix sums with a dummy head. First pass maps each prefix value
var removeZeroSumSublists = function(head) {
    const dummy = new ListNode(0, head);
    const lastWithSum = new Map();

    let sum = 0;
    for (let node = dummy; node !== null; node = node.next) {
        sum += node.val;
        lastWithSum.set(sum, node);
    }

    sum = 0;
    for (let node = dummy; node !== null; node = node.next) {
        sum += node.val;
        node.next = lastWithSum.get(sum).next;
    }
    return dummy.next;
};
