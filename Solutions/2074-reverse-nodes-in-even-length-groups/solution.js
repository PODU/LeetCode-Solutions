/**
 * @param {ListNode} head
 * @return {ListNode}
 */
var reverseEvenLengthGroups = function(head) {
    let prev = head; // group 1 is the single head node
    let g = 2;
    while (prev && prev.next) {
        const nodes = [];
        let node = prev.next, cnt = 0;
        while (node && cnt < g) { nodes.push(node); node = node.next; cnt++; }
        const len = nodes.length;
        const nextStart = node;
        if (len % 2 === 0) {
            let p = nextStart;
            for (let i = 0; i < len; i++) { nodes[i].next = p; p = nodes[i]; }
            prev.next = nodes[len - 1];
            prev = nodes[0];
        } else {
            prev = nodes[len - 1];
        }
        g++;
    }
    return head;
};
