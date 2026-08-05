/**
 * @param {Node|null} root
 * @return {number[][]}
 */
var levelOrder = function(root) {
    const res = [];
    if (!root) return res;

    let queue = [root];
    while (queue.length > 0) {
        const level = [];
        const next = [];
        for (const node of queue) {
            level.push(node.val);
            for (const child of node.children) {
                next.push(child);
            }
        }
        res.push(level);
        queue = next;
    }
    return res;
};
