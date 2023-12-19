/**
 * @param {TreeNode} root
 * @return {boolean}
 */
var isEvenOddTree = function(root) {
    let level = 0;
    let queue = [root];
    while (queue.length) {
        const next = [];
        let prev = level % 2 === 0 ? -Infinity : Infinity;
        for (const node of queue) {
            const v = node.val;
            if (level % 2 === 0) {
                if (v % 2 === 0 || v <= prev) return false;
            } else {
                if (v % 2 === 1 || v >= prev) return false;
            }
            prev = v;
            if (node.left) next.push(node.left);
            if (node.right) next.push(node.right);
        }
        queue = next;
        level++;
    }
    return true;
};
