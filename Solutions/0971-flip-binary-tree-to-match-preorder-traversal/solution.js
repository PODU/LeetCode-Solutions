/**
 * @param {TreeNode} root
 * @param {number[]} voyage
 * @return {number[]}
 */
var flipMatchVoyage = function(root, voyage) {
    const flips = [];
    let i = 0;
    let ok = true;

    const dfs = (node) => {
        if (node === null || !ok) return;
        if (node.val !== voyage[i++]) {
            ok = false;
            return;
        }
        if (node.left !== null && i < voyage.length && node.left.val !== voyage[i]) {
            flips.push(node.val);
            dfs(node.right);
            dfs(node.left);
        } else {
            dfs(node.left);
            dfs(node.right);
        }
    };

    dfs(root);
    return ok ? flips : [-1];
};
