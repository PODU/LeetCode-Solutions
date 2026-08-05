/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxLevelSum = function(root) {
    let best = -Infinity;
    let bestLevel = 1;
    let level = 0;
    let frontier = [root];

    while (frontier.length > 0) {
        level++;
        let sum = 0;
        const next = [];
        for (const node of frontier) {
            sum += node.val;
            if (node.left !== null) next.push(node.left);
            if (node.right !== null) next.push(node.right);
        }
        if (sum > best) {
            best = sum;
            bestLevel = level;
        }
        frontier = next;
    }
    return bestLevel;
};
