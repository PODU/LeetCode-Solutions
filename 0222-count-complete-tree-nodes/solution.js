/**
 * @param {TreeNode} root
 * @return {number}
 */
var countNodes = function(root) {
    const leftHeight = (node) => {
        let h = 0;
        while (node) { h++; node = node.left; }
        return h;
    };
    const rightHeight = (node) => {
        let h = 0;
        while (node) { h++; node = node.right; }
        return h;
    };
    if (!root) return 0;
    const lh = leftHeight(root);
    const rh = rightHeight(root);
    if (lh === rh) return (1 << lh) - 1; // perfect subtree
    return 1 + countNodes(root.left) + countNodes(root.right);
};
