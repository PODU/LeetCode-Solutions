/**
 * @param {TreeNode} root
 * @return {number}
 */
var distributeCoins = function(root) {
    let moves = 0;

    const dfs = (node) => {
        if (node === null) return 0;
        const l = dfs(node.left);
        const r = dfs(node.right);
        moves += Math.abs(l) + Math.abs(r);
        return node.val + l + r - 1;
    };

    dfs(root);
    return moves;
};
