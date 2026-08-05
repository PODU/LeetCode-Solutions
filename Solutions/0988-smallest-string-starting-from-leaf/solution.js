/**
 * @param {TreeNode} root
 * @return {string}
 */
var smallestFromLeaf = function(root) {
    let best = null;
    const path = [];

    const dfs = (node) => {
        if (node === null) return;
        path.push(String.fromCharCode(97 + node.val));
        if (node.left === null && node.right === null) {
            const candidate = path.slice().reverse().join('');
            if (best === null || candidate < best) best = candidate;
        } else {
            dfs(node.left);
            dfs(node.right);
        }
        path.pop();
    };

    dfs(root);
    return best;
};
