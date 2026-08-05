/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isCompleteTree = function(root) {
    const queue = [root];
    let head = 0;
    let sawNull = false;

    while (head < queue.length) {
        const node = queue[head++];
        if (node === null) {
            sawNull = true;
        } else {
            if (sawNull) return false; // real node after a gap
            queue.push(node.left);
            queue.push(node.right);
        }
    }
    return true;
};
