/**
 * @param {number[]} preorder
 * @return {TreeNode}
 */
var bstFromPreorder = function(preorder) {
    let i = 0;

    const build = (bound) => {
        if (i === preorder.length || preorder[i] > bound) return null;
        const node = new TreeNode(preorder[i++]);
        node.left = build(node.val);
        node.right = build(bound);
        return node;
    };

    return build(Infinity);
};
