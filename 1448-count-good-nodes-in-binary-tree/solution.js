/**
 * @param {TreeNode} root
 * @return {number}
 */
var goodNodes = function(root) {
    let count = 0;
    const stack = [[root, -Infinity]];
    while (stack.length) {
        const [node, max] = stack.pop();
        if (!node) continue;
        const next = Math.max(max, node.val);
        if (node.val >= max) count++;
        stack.push([node.left, next], [node.right, next]);
    }
    return count;
};
