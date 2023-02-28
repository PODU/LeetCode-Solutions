/**
 * @param {TreeNode} root1
 * @param {TreeNode} root2
 * @return {boolean}
 */
// DFS each tree collecting leaves, compare arrays
var leafSimilar = function(root1, root2) {
    const leaves = (node, out) => {
        if (node === null) return out;
        if (node.left === null && node.right === null) {
            out.push(node.val);
            return out;
        }
        leaves(node.left, out);
        leaves(node.right, out);
        return out;
    };

    const a = leaves(root1, []);
    const b = leaves(root2, []);
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
};
