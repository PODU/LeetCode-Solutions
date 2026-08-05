/**
 * @param {TreeNode} root
 * @param {TreeNode} target
 * @param {number} k
 * @return {number[]}
 */
// record each node's parent with a DFS, turning the tree into an
var distanceK = function(root, target, k) {
    const parent = new Map();
    const stack = [root];
    while (stack.length > 0) {
        const node = stack.pop();
        if (node.left) { parent.set(node.left, node); stack.push(node.left); }
        if (node.right) { parent.set(node.right, node); stack.push(node.right); }
    }

    const visited = new Set([target]);
    let frontier = [target];
    for (let d = 0; d < k; d++) {
        const next = [];
        for (const node of frontier) {
            for (const nb of [node.left, node.right, parent.get(node)]) {
                if (nb && !visited.has(nb)) {
                    visited.add(nb);
                    next.push(nb);
                }
            }
        }
        frontier = next;
    }
    return frontier.map(n => n.val);
};
