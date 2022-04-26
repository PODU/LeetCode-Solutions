/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
// iterative BFS. Process the queue one full level at a time using
var levelOrder = function(root) {
    const result = [];
    if (root === null) return result;

    let queue = [root];
    while (queue.length > 0) {
        const level = [];
        const next = [];
        for (const node of queue) {
            level.push(node.val);
            if (node.left !== null) next.push(node.left);
            if (node.right !== null) next.push(node.right);
        }
        result.push(level);
        queue = next;
    }

    return result;
};
