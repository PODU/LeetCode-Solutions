/**
 * @param {number[]} preorder
 * @param {number[]} postorder
 * @return {TreeNode}
 */
var constructFromPrePost = function(preorder, postorder) {
    const postIdx = new Map(postorder.map((v, i) => [v, i]));

    const build = (preLo, preHi, postLo, postHi) => {
        if (preLo > preHi) return null;
        const root = new TreeNode(preorder[preLo]);
        if (preLo === preHi) return root;

        const leftRoot = preorder[preLo + 1];
        const leftSize = postIdx.get(leftRoot) - postLo + 1;

        root.left = build(preLo + 1, preLo + leftSize, postLo, postLo + leftSize - 1);
        root.right = build(preLo + leftSize + 1, preHi, postLo + leftSize, postHi - 1);
        return root;
    };

    return build(0, preorder.length - 1, 0, postorder.length - 1);
};
