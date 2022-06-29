/**
 * @param {ListNode} node
 * @return {void} Do not return anything, modify node in-place instead.
 */
// delete Node in a Linked List
var deleteNode = function(node) {
    node.val = node.next.val;
    node.next = node.next.next;
};
