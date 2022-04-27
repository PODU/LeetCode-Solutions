/**
 * @param {TreeNode} root
 * @return {number[][]}
 */
var zigzagLevelOrder = function(root) {
    const result = [];
    if (root === null) return result;

    let queue = [root];
    let leftToRight = true;
    while (queue.length > 0) {
        const size = queue.length;
        const level = new Array(size);
        const next = [];
        for (let i = 0; i < size; i++) {
            const node = queue[i];
            level[leftToRight ? i : size - 1 - i] = node.val;
            if (node.left !== null) next.push(node.left);
            if (node.right !== null) next.push(node.right);
        }
        result.push(level);
        queue = next;
        leftToRight = !leftToRight;
    }

    return result;
};
