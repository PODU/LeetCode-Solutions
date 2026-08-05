/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
// process level by level (BFS). A node's cousins are all nodes on its level except its own
var replaceValueInTree = function(root) {
    root.val = 0;
    let level = [root];
    while (level.length) {
        let total = 0;
        for (const node of level) {
            if (node.left) total += node.left.val;
            if (node.right) total += node.right.val;
        }
        const next = [];
        for (const node of level) {
            const siblingSum = (node.left ? node.left.val : 0) + (node.right ? node.right.val : 0);
            const cousinSum = total - siblingSum;
            if (node.left) { node.left.val = cousinSum; next.push(node.left); }
            if (node.right) { node.right.val = cousinSum; next.push(node.right); }
        }
        level = next;
    }
    return root;
};
