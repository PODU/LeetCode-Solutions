/**
 * @param {TreeNode} root
 * @return {number}
 */
var maxSumBST = function(root) {
    let best = 0;
    const dfs = (node) => {
        if (node === null) return [true, Infinity, -Infinity, 0];
        const [lOk, lMin, lMax, lSum] = dfs(node.left);
        const [rOk, rMin, rMax, rSum] = dfs(node.right);
        if (lOk && rOk && lMax < node.val && node.val < rMin) {
            const sum = lSum + rSum + node.val;
            if (sum > best) best = sum;
            return [true, Math.min(lMin, node.val), Math.max(rMax, node.val), sum];
        }
        return [false, 0, 0, 0];
    };
    dfs(root);
    return best;
};
