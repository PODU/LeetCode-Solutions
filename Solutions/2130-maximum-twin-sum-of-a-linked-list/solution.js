/**
 * @param {ListNode} head
 * @return {number}
 */
// collect the node values into an array, then pair the i-th from the front
var pairSum = function(head) {
    const v = [];
    for (let c = head; c; c = c.next) v.push(c.val);
    let mx = 0;
    for (let i = 0, j = v.length - 1; i < j; i++, j--) {
        const s = v[i] + v[j];
        if (s > mx) mx = s;
    }
    return mx;
};
