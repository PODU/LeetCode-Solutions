/**
 * @param {ListNode} head
 * @return {number[]}
 */
// flatten to an array, then a monotonic decreasing stack of indices
var nextLargerNodes = function(head) {
    const values = [];
    for (let node = head; node !== null; node = node.next) {
        values.push(node.val);
    }

    const out = new Array(values.length).fill(0);
    const stack = []; // indices with decreasing values
    for (let i = 0; i < values.length; i++) {
        while (stack.length > 0 && values[stack[stack.length - 1]] < values[i]) {
            out[stack.pop()] = values[i];
        }
        stack.push(i);
    }
    return out;
};
