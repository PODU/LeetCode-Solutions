/**
 * @param {number[]} nums
 * @return {TreeNode}
 */
var constructMaximumBinaryTree = function(nums) {
    const stack = [];
    for (const num of nums) {
        const node = new TreeNode(num);
        let last = null;
        while (stack.length && stack[stack.length - 1].val < num) {
            last = stack.pop();
        }
        node.left = last;
        if (stack.length) {
            stack[stack.length - 1].right = node;
        }
        stack.push(node);
    }
    return stack[0];
};
