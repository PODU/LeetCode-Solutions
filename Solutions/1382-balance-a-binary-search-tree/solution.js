/**
 * @param {TreeNode} root
 * @return {TreeNode}
 */
var balanceBST = function(root) {
    const values = [];
    const inorder = (node) => {
        if (node === null) return;
        inorder(node.left);
        values.push(node.val);
        inorder(node.right);
    };
    inorder(root);

    const build = (lo, hi) => {
        if (lo > hi) return null;
        const mid = (lo + hi) >> 1;
        return {
            val: values[mid],
            left: build(lo, mid - 1),
            right: build(mid + 1, hi),
        };
    };
    return build(0, values.length - 1);
};
