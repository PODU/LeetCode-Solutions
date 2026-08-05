/**
 * @param {TreeNode} root
 * @return {number}
 */
var deepestLeavesSum = function(root) {
    let frontier = [root];
    let sum = 0;
    while (frontier.length > 0) {
        sum = 0;
        const next = [];
        for (const node of frontier) {
            sum += node.val;
            if (node.left !== null) next.push(node.left);
            if (node.right !== null) next.push(node.right);
        }
        frontier = next;
    }
    return sum;
};
