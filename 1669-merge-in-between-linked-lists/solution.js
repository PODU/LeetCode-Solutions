/**
 * @param {ListNode} list1
 * @param {number} a
 * @param {number} b
 * @param {ListNode} list2
 * @return {ListNode}
 */
var mergeInBetween = function(list1, a, b, list2) {
    let before = list1;
    for (let i = 0; i < a - 1; i++) before = before.next;
    let after = before;
    for (let i = a - 1; i <= b; i++) after = after.next; // node right after b
    before.next = list2;
    let tail = list2;
    while (tail.next) tail = tail.next;
    tail.next = after;
    return list1;
};
