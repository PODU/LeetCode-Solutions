/**
 * @param {TreeNode} root
 * @return {number}
 */
var longestZigZag = function(root) {
    let best = 0;
    // returns [lenIfParentGoesLeftToMe, lenIfParentGoesRightToMe]
    const dfs = (node) => {
        if (node === null) return [-1, -1];
        const [ll, lr] = dfs(node.left);
        const [rl, rr] = dfs(node.right);
        const left = lr + 1; // step left, then child must zig right
        const right = rl + 1; // step right, then child must zag left
        best = Math.max(best, left, right);
        return [left, right];
    };
    dfs(root);
    return best;
};
