/**
 * @param {TreeNode} root
 * @return {number}
 */
var pseudoPalindromicPaths = function(root) {
    let count = 0;
    const stack = [[root, 0]];
    while (stack.length) {
        const [node, mask] = stack.pop();
        if (!node) continue;
        const next = mask ^ (1 << node.val);
        if (!node.left && !node.right) {
            if ((next & (next - 1)) === 0) count++;
            continue;
        }
        stack.push([node.left, next], [node.right, next]);
    }
    return count;
};
