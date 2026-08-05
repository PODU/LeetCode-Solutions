/**
 * @param {ListNode} l1
 * @param {ListNode} l2
 * @return {ListNode}
 */
var addTwoNumbers = function(l1, l2) {
    const s1 = [];
    const s2 = [];
    for (let n = l1; n !== null; n = n.next) s1.push(n.val);
    for (let n = l2; n !== null; n = n.next) s2.push(n.val);

    let carry = 0;
    let head = null;
    while (s1.length > 0 || s2.length > 0 || carry > 0) {
        const sum = (s1.length ? s1.pop() : 0) + (s2.length ? s2.pop() : 0) + carry;
        carry = Math.floor(sum / 10);
        const node = new ListNode(sum % 10);
        node.next = head;
        head = node;
    }
    return head;
};
