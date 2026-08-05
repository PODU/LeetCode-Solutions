/**
 * @param {ListNode} head
 */
var Solution = function(head) {
    this.head = head;
};

/**
 * @return {number}
 */
Solution.prototype.getRandom = function() {
    let result = this.head.val;
    let node = this.head.next;
    let i = 2;
    while (node !== null) {
        if (Math.random() < 1 / i) {
            result = node.val;
        }
        node = node.next;
        i++;
    }
    return result;
};
